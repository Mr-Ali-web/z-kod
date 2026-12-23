import time

def tub_sonlar(n):
    elak = [True] * (n + 1)
    elak[0] = elak[1] = False
    for i in range(2, int(n ** 0.5) + 1):
        if elak[i]:
            for j in range(i * i, n + 1, i):
                elak[j] = False
    return [i for i, t in enumerate(elak) if t]

bosh = time.time()
natija = tub_sonlar(10000)
print("Tub sonlar soni:", len(natija))
print("Oxirgi 5 tasi:", natija[-5:])
print(f"Vaqt: {(time.time() - bosh) * 1000:.1f} ms")
