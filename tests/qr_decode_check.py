#!/usr/bin/env python3
"""Decodes the QR codes SuiteTests writes (The Crate's phone link) with OpenCV and checks the text.
Run SuiteTests first, then:  python3 tests/qr_decode_check.py   ->  prints "QR decode: OK"."""
import os, sys, tempfile
import cv2

tmp = tempfile.gettempdir()
want = {"crate_qr_test.pgm": "http://192.168.1.20:47812/p/0123456789abcdef0123456789abcdef/"}
lengths = [10, 20, 30, 50, 70, 100, 120, 150, 180, 213]
texts = {n: "".join(chr(ord('a') + (i * 7) % 26) for i in range(n)) for n in lengths}
bad = 0
for name in sorted(os.listdir(tmp)):
    if not (name.startswith("crate_qr_") and name.endswith(".pgm")):
        continue
    img = cv2.imread(os.path.join(tmp, name), 0)
    got = cv2.QRCodeDetector().detectAndDecode(img)[0]
    ok = got == want[name] if name in want else got in texts.values()
    print(f"{name}: {'ok' if ok else 'FAILED'} ({len(got)} chars)")
    bad += 0 if ok else 1
if not os.path.exists(os.path.join(tmp, "crate_qr_test.pgm")):
    print("no QR pictures - run SuiteTests first"); sys.exit(2)
print("QR decode: OK" if bad == 0 else f"QR decode: {bad} failed")
sys.exit(1 if bad else 0)
