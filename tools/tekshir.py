#!/usr/bin/env python3
"""kitob/*.md ichidagi ```python bloklarini ishga tushirib tekshiradi.
input() ishlatadigan bloklar o'tkazib yuboriladi (ular interaktiv)."""
import glob
import os
import re
import subprocess
import sys
import tempfile

KOD = re.compile(r"```python\n(.*?)```", re.S)

jami = 0
xato = 0
otkazildi = 0

for fayl in sorted(glob.glob(os.path.join("kitob", "*.md"))):
    matn = open(fayl, encoding="utf-8").read()
    for n, blok in enumerate(KOD.findall(matn), 1):
        kod = blok.rstrip("\n")
        if "input(" in kod:
            otkazildi += 1
            continue
        jami += 1
        with tempfile.NamedTemporaryFile("w", suffix=".py", delete=False, encoding="utf-8") as f:
            f.write(kod + "\n")
            yol = f.name
        try:
            r = subprocess.run([sys.executable, yol], capture_output=True, text=True, timeout=20)
            if r.returncode != 0:
                xato += 1
                print("XATO  %s — %d-blok" % (os.path.basename(fayl), n))
                print("      " + (r.stderr.strip().splitlines() or ["?"])[-1])
            else:
                print("ok    %s — %d-blok" % (os.path.basename(fayl), n))
        finally:
            os.unlink(yol)

print("\n%d blok ishga tushdi, %d xato, %d interaktiv blok o'tkazib yuborildi" % (jami, xato, otkazildi))
sys.exit(1 if xato else 0)
