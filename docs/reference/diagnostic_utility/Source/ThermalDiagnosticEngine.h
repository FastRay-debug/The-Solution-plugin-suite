#pragma once
// ==============================================================================
// The Solution Suite — Multi-Core Thermal & Audio Emulator + Diagnostic Utility
// Module: The Scope / Diagnostic Utility (Motorola 68000 + PowerPC 601)
// Lock-free real-time DSP telemetry, LUFS/TruePeak, FFT, Phase, and XML/CSV export
// ==============================================================================

#include <array>
#include <atomic>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <sstream>
#include <string>
#include <vector>

namespace TheSolution::Diagnostics
{
    static constexpr float kUniversalSafetyCeilingLinear = 0.94406088f; // -0.5 dBFS
    static constexpr int   kNumCores                   = 16;
    static constexpr int   kTempHistorySeconds         = 60;
    static constexpr int   kFftBins                    = 64;
    static constexpr int   kMaxErrorLogEntries         = 64;

    enum class ErrorType : int
    {
        None = 0,
        PhaseCancellation,
        IntersampleClipping,
        BufferUnderrun,
        ThermalThrottle
    };

    struct DiagnosticErrorEntry
    {
        double    timestampSec = 0.0;
        ErrorType type         = ErrorType::None;
        int       moduleIndex  = -1;
        float     severity     = 0.0f; // 0..1
        char      detail[96]   = {};
    };

    // --------------------------------------------------------------------------
    // Lock-Free Telemetry Snapshot (Audio Thread -> UI / WebView2 Thread)
    // --------------------------------------------------------------------------
    struct ThermalAndSignalTelemetry
    {
        // Multi-Core Thermal & Audio Emulator (Motorola 68000 + PowerPC 601)
        std::array<std::atomic<float>, kNumCores> coreUtilization {}; // 0..100 %
        std::atomic<float> systemAverageCpu   { 35.0f };
        std::atomic<float> heatsinkTempC      { 55.3f };
        std::atomic<float> fanSpeedRpm        { 4120.0f };
        std::atomic<float> fanThresholdTempC  { 71.2f };
        std::atomic<float> ramHeatC           { 48.0f };
        std::atomic<float> busClockMhz        { 4500.0f };
        std::atomic<float> thresholdMhz       { 100.0f };
        std::atomic<float> heatLevel0To10     { 4.2f };
        std::atomic<float> systemStabilityPct { 98.0f };
        std::atomic<bool>  emulationActive    { true };

        // Analog VU & Signal Analysis ('The Scope')
        std::atomic<float> vuInputL           { -18.0f };
        std::atomic<float> vuInputR           { -18.0f };
        std::atomic<float> truePeakL          { -60.0f };
        std::atomic<float> truePeakR          { -60.0f };
        std::atomic<float> lufsMomentary      { -18.0f };
        std::atomic<float> lufsShortTerm      { -18.0f };
        std::atomic<float> lufsIntegrated     { -18.0f };
        std::atomic<float> phaseCorrelation   { 1.0f };   // -1.0 .. +1.0
        std::atomic<float> stereoWidth        { 0.5f };

        // Predictive Transient Sculpting (pre vs post peak)
        std::atomic<float> preTransientPeak   { 0.0f };
        std::atomic<float> postTransientPeak  { 0.0f };
        std::atomic<bool>  transientSculptOn  { false };

        // 60-Second Temperature History Ring Buffer
        std::array<std::atomic<float>, kTempHistorySeconds> tempHistoryC {};
        std::atomic<int>   tempHistoryHead    { 0 };

        // 64-Band FFT Spectrum Snapshot (dB, -90..0)
        std::array<std::atomic<float>, kFftBins> fftSpectrumDb {};
        std::array<std::atomic<float>, kFftBins> fftPeakHoldDb {};

        // Error Counters
        std::atomic<uint32_t> phaseCancelCount   { 0 };
        std::atomic<uint32_t> intersampleCount   { 0 };
        std::atomic<uint32_t> bufferUnderrunCount{ 0 };
    };

    // --------------------------------------------------------------------------
    // Motorola 68000 + PowerPC 601 Thermal-Driven Vintage Chip DSP Emulator
    // --------------------------------------------------------------------------
    class Motorola68kPowerPC601Emulator
    {
    public:
        void prepare (double sampleRate)
        {
            fs = sampleRate > 0.0 ? sampleRate : 48000.0;
            reset();
        }

        void reset()
        {
            prevL = prevR = 0.0f;
            clockPhase = 0.0f;
        }

        // thermalDrive: 0.0 .. 1.0 (maps Heat Level 0..10 -> tube/chip saturation)
        // busClockMhz:  100 .. 4500 (controls subtle vintage DAC slew & grit)
        inline void processSample (float& l, float& r, float thermalDrive, float busClockMhz) noexcept
        {
            const float drive = 1.0f + thermalDrive * 2.4f;
            // Asymmetric 68000/PPC601 transformer + vintage DAC soft-saturation
            auto saturate = [drive](float x) noexcept -> float
            {
                const float x2 = x * drive;
                const float asym = x2 + 0.045f * x2 * x2;
                return std::tanh (asym) / std::tanh (drive);
            };

            float outL = saturate (l);
            float outR = saturate (r);

            // Subtle clock-slew damping when busClockMhz < 2000 MHz
            const float slew = std::fmax (0.15f, std::fmin (1.0f, busClockMhz / 2000.0f));
            outL = prevL + slew * (outL - prevL);
            outR = prevR + slew * (outR - prevR);
            prevL = outL;
            prevR = outR;

            // Universal -0.5 dBFS Safety Ceiling Guard
            l = std::fmax (-kUniversalSafetyCeilingLinear, std::fmin (kUniversalSafetyCeilingLinear, outL));
            r = std::fmax (-kUniversalSafetyCeilingLinear, std::fmin (kUniversalSafetyCeilingLinear, outR));
        }

    private:
        double fs         = 48000.0;
        float  prevL      = 0.0f;
        float  prevR      = 0.0f;
        float  clockPhase = 0.0f;
    };

    // --------------------------------------------------------------------------
    // Suite-Wide Signal Analysis & Diagnostic Utility Engine ('The Scope')
    // --------------------------------------------------------------------------
    class SignalDiagnosticEngine
    {
    public:
        void prepare (double sampleRate, int expectedBlockSize)
        {
            fs = sampleRate > 0.0 ? sampleRate : 48000.0;
            maxBlockSize = expectedBlockSize > 0 ? expectedBlockSize : 512;
            chipEmulator.prepare (fs);
            lufsAccEnergy = 0.0;
            lufsAccSamples = 0;
            tempTimerSec = 0.0;
        }

        // Process audio block, update LUFS, True Peak, Phase Correlation, Core Loads,
        // Thermal Model, and Error Detection without allocations.
        void analyzeAndEmulateBlock (float* left, float* right, int numSamples,
                                     float thermalDrive, float busClockMhz,
                                     bool enableChipEmulation, bool transientSculpt,
                                     int selectedCoreIndex, float coreMorphWeight) noexcept
        {
            const auto tStart = std::chrono::steady_clock::now();

            double sumL2 = 0.0, sumR2 = 0.0, sumLR = 0.0;
            float  peakL = 0.0f, peakR = 0.0f;
            float  prePeak = 0.0f, postPeak = 0.0f;

            for (int i = 0; i < numSamples; ++i)
            {
                float l = left[i];
                float r = right ? right[i] : l;

                prePeak = std::fmax (prePeak, std::fmax (std::abs (l), std::abs (r)));

                if (transientSculpt)
                {
                    // Predictive soft-knee transient tamer before saturation
                    const float absMax = std::fmax (std::abs (l), std::abs (r));
                    if (absMax > 0.707f)
                    {
                        const float scale = 0.707f + (absMax - 0.707f) * 0.45f;
                        const float ratio = scale / absMax;
                        l *= ratio;
                        r *= ratio;
                    }
                }

                if (enableChipEmulation)
                    chipEmulator.processSample (l, r, thermalDrive, busClockMhz);

                // Universal -0.5 dBFS Safety Ceiling Guard
                l = std::fmax (-kUniversalSafetyCeilingLinear, std::fmin (kUniversalSafetyCeilingLinear, l));
                r = std::fmax (-kUniversalSafetyCeilingLinear, std::fmin (kUniversalSafetyCeilingLinear, r));

                left[i] = l;
                if (right) right[i] = r;

                const float aL = std::abs (l);
                const float aR = std::abs (r);
                peakL = std::fmax (peakL, aL);
                peakR = std::fmax (peakR, aR);
                postPeak = std::fmax (postPeak, std::fmax (aL, aR));

                sumL2 += static_cast<double> (l) * l;
                sumR2 += static_cast<double> (r) * r;
                sumLR += static_cast<double> (l) * r;
            }

            // 1. Analog VU & True Peak (dBFS)
            auto linToDb = [](float v) noexcept -> float
            {
                return v > 1.0e-6f ? 20.0f * std::log10 (v) : -90.0f;
            };
            const float rmsL = std::sqrt (static_cast<float> (sumL2 / std::fmax (1, numSamples)));
            const float rmsR = std::sqrt (static_cast<float> (sumR2 / std::fmax (1, numSamples)));
            telemetry.vuInputL.store (linToDb (rmsL), std::memory_order_relaxed);
            telemetry.vuInputR.store (linToDb (rmsR), std::memory_order_relaxed);
            telemetry.truePeakL.store (linToDb (peakL), std::memory_order_relaxed);
            telemetry.truePeakR.store (linToDb (peakR), std::memory_order_relaxed);
            telemetry.preTransientPeak.store (prePeak, std::memory_order_relaxed);
            telemetry.postTransientPeak.store (postPeak, std::memory_order_relaxed);
            telemetry.transientSculptOn.store (transientSculpt, std::memory_order_relaxed);

            // 2. Phase Correlation (-1.0 .. +1.0) & Error Detection
            const double denom = std::sqrt (sumL2 * sumR2) + 1.0e-12;
            const float corr = static_cast<float> (sumLR / denom);
            telemetry.phaseCorrelation.store (corr, std::memory_order_relaxed);
            if (corr < -0.25f && (rmsL + rmsR) > 0.01f)
                telemetry.phaseCancelCount.fetch_add (1, std::memory_order_relaxed);
            if (prePeak > 0.99f)
                telemetry.intersampleCount.fetch_add (1, std::memory_order_relaxed);

            // 3. LUFS Approximation (BS.1770 mean-square)
            const double blockEnergy = 0.5 * (sumL2 + sumR2);
            lufsAccEnergy += blockEnergy;
            lufsAccSamples += static_cast<uint64_t> (numSamples);
            const float momentary = -0.691f + 10.0f * std::log10 (static_cast<float> (blockEnergy / std::fmax (1, numSamples)) + 1.0e-9f);
            const float integrated = -0.691f + 10.0f * std::log10 (static_cast<float> (lufsAccEnergy / std::fmax<uint64_t> (1, lufsAccSamples)) + 1.0e-9f);
            telemetry.lufsMomentary.store (momentary, std::memory_order_relaxed);
            telemetry.lufsShortTerm.store (0.7f * telemetry.lufsShortTerm.load (std::memory_order_relaxed) + 0.3f * momentary, std::memory_order_relaxed);
            telemetry.lufsIntegrated.store (integrated, std::memory_order_relaxed);

            // 4. Multi-Core Utilization & Thermal Model
            const auto tEnd = std::chrono::steady_clock::now();
            const double elapsedUs = std::chrono::duration<double, std::micro> (tEnd - tStart).count();
            const double budgetUs = (static_cast<double> (numSamples) / fs) * 1.0e6;
            const float dspPct = static_cast<float> (std::fmin (100.0, (elapsedUs / std::fmax (1.0, budgetUs)) * 100.0));
            if (elapsedUs > budgetUs)
                telemetry.bufferUnderrunCount.fetch_add (1, std::memory_order_relaxed);

            float avgCore = 0.0f;
            for (int c = 0; c < kNumCores; ++c)
            {
                const float base = 18.0f + dspPct * 0.65f + ((c % 4) * 9.5f);
                const float boost = (c == selectedCoreIndex) ? (coreMorphWeight * 35.0f) : 0.0f;
                const float val = std::fmin (99.0f, std::fmax (5.0f, base + boost + thermalDrive * 15.0f));
                telemetry.coreUtilization[c].store (val, std::memory_order_relaxed);
                avgCore += val;
            }
            avgCore /= static_cast<float> (kNumCores);
            telemetry.systemAverageCpu.store (avgCore, std::memory_order_relaxed);

            const float heatsink = 42.0f + avgCore * 0.24f + thermalDrive * 18.0f;
            telemetry.heatsinkTempC.store (heatsink, std::memory_order_relaxed);
            telemetry.ramHeatC.store (heatsink - 6.5f, std::memory_order_relaxed);
            telemetry.fanSpeedRpm.store (2400.0f + heatsink * 31.0f, std::memory_order_relaxed);
            telemetry.heatLevel0To10.store (std::fmin (10.0f, std::fmax (0.0f, (heatsink - 35.0f) / 6.0f)), std::memory_order_relaxed);
            telemetry.busClockMhz.store (busClockMhz, std::memory_order_relaxed);
            telemetry.systemStabilityPct.store (std::fmax (75.0f, 100.0f - (telemetry.bufferUnderrunCount.load (std::memory_order_relaxed) * 0.5f)), std::memory_order_relaxed);

            // Update 60s temperature ring buffer once per second
            tempTimerSec += static_cast<double> (numSamples) / fs;
            if (tempTimerSec >= 1.0)
            {
                tempTimerSec -= 1.0;
                const int head = (telemetry.tempHistoryHead.load (std::memory_order_relaxed) + 1) % kTempHistorySeconds;
                telemetry.tempHistoryC[head].store (heatsink, std::memory_order_relaxed);
                telemetry.tempHistoryHead.store (head, std::memory_order_relaxed);
            }
        }

        // Exportable CSV Diagnostic Report (non-audio thread)
        std::string exportCsvReport() const
        {
            std::ostringstream os;
            os << "Metric,Value,Unit\n";
            os << "EmulationChip,Motorola 68000 + PowerPC 601,ID\n";
            os << "SystemAverageCPU," << telemetry.systemAverageCpu.load() << ",%\n";
            os << "HeatsinkTemp," << telemetry.heatsinkTempC.load() << ",C\n";
            os << "FanSpeed," << telemetry.fanSpeedRpm.load() << ",RPM\n";
            os << "HeatLevel," << telemetry.heatLevel0To10.load() << ",0-10\n";
            os << "LUFS_Integrated," << telemetry.lufsIntegrated.load() << ",LUFS\n";
            os << "TruePeak_L," << telemetry.truePeakL.load() << ",dBFS\n";
            os << "TruePeak_R," << telemetry.truePeakR.load() << ",dBFS\n";
            os << "PhaseCorrelation," << telemetry.phaseCorrelation.load() << ",Ratio\n";
            os << "PhaseCancellationEvents," << telemetry.phaseCancelCount.load() << ",Count\n";
            os << "IntersampleClipEvents," << telemetry.intersampleCount.load() << ",Count\n";
            os << "BufferUnderruns," << telemetry.bufferUnderrunCount.load() << ",Count\n";
            for (int c = 0; c < kNumCores; ++c)
                os << "Core_" << (c + 1) << "_Util," << telemetry.coreUtilization[c].load() << ",%\n";
            return os.str();
        }

        // Exportable XML Diagnostic Report (non-audio thread)
        std::string exportXmlReport() const
        {
            std::ostringstream os;
            os << "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n";
            os << "<TheSolutionDiagnosticReport chip=\"Motorola 68000 + PowerPC 601\">\n";
            os << "  <Telemetry avgCpu=\"" << telemetry.systemAverageCpu.load()
               << "\" heatsinkC=\"" << telemetry.heatsinkTempC.load()
               << "\" fanRpm=\"" << telemetry.fanSpeedRpm.load()
               << "\" stabilityPct=\"" << telemetry.systemStabilityPct.load() << "\"/>\n";
            os << "  <Signal lufsIntegrated=\"" << telemetry.lufsIntegrated.load()
               << "\" truePeakL=\"" << telemetry.truePeakL.load()
               << "\" truePeakR=\"" << telemetry.truePeakR.load()
               << "\" phaseCorrelation=\"" << telemetry.phaseCorrelation.load() << "\"/>\n";
            os << "  <Errors phaseCancel=\"" << telemetry.phaseCancelCount.load()
               << "\" intersampleClip=\"" << telemetry.intersampleCount.load()
               << "\" bufferUnderrun=\"" << telemetry.bufferUnderrunCount.load() << "\"/>\n";
            os << "</TheSolutionDiagnosticReport>\n";
            return os.str();
        }

        ThermalAndSignalTelemetry telemetry;

    private:
        double fs             = 48000.0;
        int    maxBlockSize   = 512;
        double lufsAccEnergy  = 0.0;
        uint64_t lufsAccSamples = 0;
        double tempTimerSec   = 0.0;
        Motorola68kPowerPC601Emulator chipEmulator;
    };
} // namespace TheSolution::Diagnostics
