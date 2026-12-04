#pragma once

// A small QR code encoder (ISO/IEC 18004): byte mode, error correction level M, versions 1-10 (up to 213 bytes).
// Used for The Crate's phone preview link (a URL on the local network), so the phone can scan it off the screen.
// No outside code: Reed-Solomon over GF(256) (0x11D), the standard function patterns, all 8 masks tried with the
// usual penalty rules and the lowest one kept.

#include <juce_core/juce_core.h>
#include <array>
#include <vector>

namespace SolutionDSP {

    class QrCode
    {
    public:
        // Returns false if the text is too long (more than version 10-M holds).
        bool encode (const juce::String& text)
        {
            const auto* utf8 = text.toRawUTF8();
            std::vector<std::uint8_t> bytes (utf8, utf8 + std::strlen (utf8));
            int ver = 0;
            for (int v = 1; v <= 10; ++v)
                if (4 + 8 + 8 * (int) bytes.size() <= numDataCodewords (v) * 8 && (v < 10 || 4 + 16 + 8 * (int) bytes.size() <= numDataCodewords (v) * 8)) { ver = v; break; }
            if (ver == 0) return false;
            version = ver; size = ver * 4 + 17;
            modules.assign ((size_t) (size * size), 0); func.assign ((size_t) (size * size), 0);

            // data bits: mode 0100, count, bytes, terminator, pad
            std::vector<bool> bits;
            auto put = [&] (std::uint32_t val, int n) { for (int i = n - 1; i >= 0; --i) bits.push_back (((val >> i) & 1) != 0); };
            put (4, 4); put ((std::uint32_t) bytes.size(), ver < 10 ? 8 : 16);
            for (auto b : bytes) put (b, 8);
            const int cap = numDataCodewords (ver) * 8;
            put (0, juce::jmin (4, cap - (int) bits.size()));
            put (0, (8 - (int) bits.size() % 8) % 8);
            for (std::uint8_t pad = 0xEC; (int) bits.size() < cap; pad ^= 0xEC ^ 0x11) put (pad, 8);
            std::vector<std::uint8_t> data (bits.size() / 8, 0);
            for (size_t i = 0; i < bits.size(); ++i) if (bits[i]) data[i >> 3] |= (std::uint8_t) (1 << (7 - (i & 7)));

            drawFunctionPatterns();
            drawCodewords (addEccAndInterleave (data));
            int bestMask = 0; long bestPenalty = -1;
            for (int m = 0; m < 8; ++m)
            {
                applyMask (m); drawFormatBits (m);
                const long p = penalty();
                if (bestPenalty < 0 || p < bestPenalty) { bestPenalty = p; bestMask = m; }
                applyMask (m);           // undo (XOR)
            }
            mask = bestMask; applyMask (mask); drawFormatBits (mask);
            return true;
        }

        int getSize() const { return size; }
        int getVersion() const { return version; }
        int getMask() const { return mask; }
        bool dark (int x, int y) const { return x >= 0 && y >= 0 && x < size && y < size && modules[(size_t) (y * size + x)] != 0; }
        // Rows of '1' (dark) and '0' (light), for the page to draw.
        juce::StringArray rows() const
        {
            juce::StringArray r;
            for (int y = 0; y < size; ++y) { juce::String s; for (int x = 0; x < size; ++x) s << (dark (x, y) ? '1' : '0'); r.add (s); }
            return r;
        }

        // GF(256) helpers (public for the tests)
        static std::uint8_t gfMul (std::uint8_t x, std::uint8_t y)
        {
            int z = 0;
            for (int i = 7; i >= 0; --i) { z = (z << 1) ^ ((z >> 7) * 0x11D); z ^= ((y >> i) & 1) * x; }
            return (std::uint8_t) z;
        }
        static std::vector<std::uint8_t> rsDivisor (int degree)
        {
            std::vector<std::uint8_t> r ((size_t) degree, 0); r[(size_t) degree - 1] = 1; std::uint8_t root = 1;
            for (int i = 0; i < degree; ++i)
            {
                for (size_t j = 0; j < r.size(); ++j) { r[j] = gfMul (r[j], root); if (j + 1 < r.size()) r[j] ^= r[j + 1]; }
                root = gfMul (root, 0x02);
            }
            return r;
        }
        static std::vector<std::uint8_t> rsRemainder (const std::vector<std::uint8_t>& data, const std::vector<std::uint8_t>& div)
        {
            std::vector<std::uint8_t> r (div.size(), 0);
            for (auto b : data)
            {
                const std::uint8_t f = (std::uint8_t) (b ^ r[0]);
                r.erase (r.begin()); r.push_back (0);
                for (size_t i = 0; i < r.size(); ++i) r[i] ^= gfMul (div[i], f);
            }
            return r;
        }
        static int numRawModules (int ver)
        {
            int r = (16 * ver + 128) * ver + 64;
            if (ver >= 2) { const int na = ver / 7 + 2; r -= (25 * na - 10) * na - 55; if (ver >= 7) r -= 36; }
            return r;
        }
        static int eccPerBlock (int ver) { static const int t[] = { 0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26 }; return t[ver]; }
        static int numBlocks (int ver)   { static const int t[] = { 0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5 }; return t[ver]; }
        static int numDataCodewords (int ver) { return numRawModules (ver) / 8 - eccPerBlock (ver) * numBlocks (ver); }

    private:
        int version = 0, size = 0, mask = 0;
        std::vector<std::uint8_t> modules, func;

        void set (int x, int y, bool d) { modules[(size_t) (y * size + x)] = d ? 1 : 0; func[(size_t) (y * size + x)] = 1; }
        bool isFunc (int x, int y) const { return func[(size_t) (y * size + x)] != 0; }

        std::vector<int> alignPositions() const
        {
            if (version == 1) return {};
            const int na = version / 7 + 2, step = (version * 4 + na * 2 + 1) / (na * 2 - 2) * 2;
            std::vector<int> r { 6 };
            for (int pos = size - 7; (int) r.size() < na; pos -= step) r.insert (r.begin() + 1, pos);
            return r;
        }
        void drawFunctionPatterns()
        {
            for (int i = 0; i < size; ++i) { set (6, i, i % 2 == 0); set (i, 6, i % 2 == 0); }
            auto finder = [&] (int cx, int cy)
            {
                for (int dy = -4; dy <= 4; ++dy) for (int dx = -4; dx <= 4; ++dx)
                {
                    const int x = cx + dx, y = cy + dy, d = juce::jmax (std::abs (dx), std::abs (dy));
                    if (x >= 0 && y >= 0 && x < size && y < size) set (x, y, d != 2 && d != 4);
                }
            };
            finder (3, 3); finder (size - 4, 3); finder (3, size - 4);
            const auto ap = alignPositions(); const int n = (int) ap.size();
            for (int i = 0; i < n; ++i) for (int j = 0; j < n; ++j)
            {
                if ((i == 0 && j == 0) || (i == 0 && j == n - 1) || (i == n - 1 && j == 0)) continue;
                for (int dy = -2; dy <= 2; ++dy) for (int dx = -2; dx <= 2; ++dx) set (ap[(size_t) i] + dx, ap[(size_t) j] + dy, juce::jmax (std::abs (dx), std::abs (dy)) != 1);
            }
            drawFormatBits (0);
            if (version >= 7)
            {
                int rem = version; for (int i = 0; i < 12; ++i) rem = (rem << 1) ^ ((rem >> 11) * 0x1F25);
                const long bits = (long) version << 12 | rem;
                for (int i = 0; i < 18; ++i) { const bool b = ((bits >> i) & 1) != 0; const int a = size - 11 + i % 3, c = i / 3; set (a, c, b); set (c, a, b); }
            }
        }
        void drawFormatBits (int m)
        {
            const int dataBits = 0 << 3 | m;          // level M = 00
            int rem = dataBits; for (int i = 0; i < 10; ++i) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
            const int bits = (dataBits << 10 | rem) ^ 0x5412;
            auto bit = [&] (int i) { return ((bits >> i) & 1) != 0; };
            for (int i = 0; i <= 5; ++i) set (8, i, bit (i));
            set (8, 7, bit (6)); set (8, 8, bit (7)); set (7, 8, bit (8));
            for (int i = 9; i < 15; ++i) set (14 - i, 8, bit (i));
            for (int i = 0; i < 8; ++i) set (size - 1 - i, 8, bit (i));
            for (int i = 8; i < 15; ++i) set (8, size - 15 + i, bit (i));
            set (8, size - 8, true);
        }
        std::vector<std::uint8_t> addEccAndInterleave (const std::vector<std::uint8_t>& data) const
        {
            const int nb = numBlocks (version), ecc = eccPerBlock (version), raw = numRawModules (version) / 8;
            const int numShort = nb - raw % nb, shortLen = raw / nb;
            const auto div = rsDivisor (ecc);
            std::vector<std::vector<std::uint8_t>> blocks;
            for (int i = 0, k = 0; i < nb; ++i)
            {
                const int len = shortLen - ecc + (i < numShort ? 0 : 1);
                std::vector<std::uint8_t> d (data.begin() + k, data.begin() + k + len); k += len;
                const auto e = rsRemainder (d, div);
                if (i < numShort) d.push_back (0);
                d.insert (d.end(), e.begin(), e.end());
                blocks.push_back (d);
            }
            std::vector<std::uint8_t> out;
            for (size_t i = 0; i < blocks[0].size(); ++i)
                for (size_t j = 0; j < blocks.size(); ++j)
                    if (i != (size_t) (shortLen - ecc) || (int) j >= numShort) out.push_back (blocks[j][i]);
            return out;
        }
        void drawCodewords (const std::vector<std::uint8_t>& data)
        {
            size_t i = 0;
            for (int right = size - 1; right >= 1; right -= 2)
            {
                if (right == 6) right = 5;
                for (int vert = 0; vert < size; ++vert)
                    for (int j = 0; j < 2; ++j)
                    {
                        const int x = right - j; const bool up = ((right + 1) & 2) == 0; const int y = up ? size - 1 - vert : vert;
                        if (! isFunc (x, y) && i < data.size() * 8) { modules[(size_t) (y * size + x)] = (std::uint8_t) ((data[i >> 3] >> (7 - (i & 7))) & 1); ++i; }
                    }
            }
        }
        void applyMask (int m)
        {
            for (int y = 0; y < size; ++y) for (int x = 0; x < size; ++x)
            {
                if (isFunc (x, y)) continue;
                bool inv = false;
                switch (m)
                {
                    case 0: inv = (x + y) % 2 == 0; break;
                    case 1: inv = y % 2 == 0; break;
                    case 2: inv = x % 3 == 0; break;
                    case 3: inv = (x + y) % 3 == 0; break;
                    case 4: inv = (x / 3 + y / 2) % 2 == 0; break;
                    case 5: inv = x * y % 2 + x * y % 3 == 0; break;
                    case 6: inv = (x * y % 2 + x * y % 3) % 2 == 0; break;
                    default: inv = ((x + y) % 2 + x * y % 3) % 2 == 0; break;
                }
                if (inv) modules[(size_t) (y * size + x)] ^= 1;
            }
        }
        long penalty() const
        {
            long p = 0;
            // runs of 5+ in rows and columns (N1 = 3), 1:1:3:1:1 finder look-alikes (N3 = 40)
            for (int pass = 0; pass < 2; ++pass)
                for (int a = 0; a < size; ++a)
                {
                    int run = 0; bool last = false;
                    for (int b = 0; b < size; ++b)
                    {
                        const bool d = pass == 0 ? dark (b, a) : dark (a, b);
                        if (b > 0 && d == last) { if (++run == 5) p += 3; else if (run > 5) ++p; }
                        else { run = 1; last = d; }
                        if (b >= 6)
                        {
                            auto at = [&] (int k) { return pass == 0 ? dark (b - 6 + k, a) : dark (a, b - 6 + k); };
                            if (at (0) && ! at (1) && at (2) && at (3) && at (4) && ! at (5) && at (6)) p += 40;
                        }
                    }
                }
            // 2x2 blocks (N2 = 3)
            for (int y = 0; y + 1 < size; ++y) for (int x = 0; x + 1 < size; ++x)
            { const bool d = dark (x, y); if (d == dark (x + 1, y) && d == dark (x, y + 1) && d == dark (x + 1, y + 1)) p += 3; }
            // balance (N4 = 10 per 5% away from half)
            long darkN = 0; for (auto m : modules) darkN += m;
            const long total = (long) size * size;
            p += (std::abs (darkN * 20 - total * 10) + total - 1) / total * 10 - 10;
            return p;
        }
    };
}
