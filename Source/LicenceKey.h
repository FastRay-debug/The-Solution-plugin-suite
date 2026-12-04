#pragma once
// The PUBLIC half of the licence key pair, compiled into every plug-in. Empty until Fast Ray makes the real pair:
//     python3 packaging/licence/licence_tool.py make-keys --out "<a folder that is NOT in this repo>"
// It writes the private key there (keep it safe, never commit it) and prints the line to paste here.
// While this is empty, no licence key can be valid - which is fine: licensing is off until a store is chosen.
namespace SolutionBiz
{
    inline constexpr const char* publicKey = "";
}
