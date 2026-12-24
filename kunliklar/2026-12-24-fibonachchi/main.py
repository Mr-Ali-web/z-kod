import time
from functools import lru_cache

def sekin(n):
    return n if n < 2 else sekin(n - 1) + sekin(n - 2)

@lru_cache(maxsize=None)
def tez(n):
    return n if n < 2 else tez(n - 1) + tez(n - 2)

n = 28
bosh = time.time()
sekin(n)
sekin_vaqt = time.time() - bosh

bosh = time.time()
tez(n)
tez_vaqt = time.time() - bosh

print(f"sekin: {sekin_vaqt:.3f} s")
print(f"tez:   {tez_vaqt:.5f} s")
print(f"farq:  {sekin_vaqt / tez_vaqt:.0f} marta")
