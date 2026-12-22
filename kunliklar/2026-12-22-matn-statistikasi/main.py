matn = """Kod yozish — bu hunar. Kod o'qish — bu san'at.
Yaxshi kod kelajakdagi o'zingizga yozilgan xat."""

sozlar = matn.lower().split()
tozalangan = [s.strip(".,!?:;\"'") for s in sozlar]
hisob = {}
for soz in tozalangan:
    if soz:
        hisob[soz] = hisob.get(soz, 0) + 1

print("So'zlar:", len(tozalangan))
print("Harflar:", len(matn))
print("Eng ko'p uchragan 3 so'z:")
for soz, soni in sorted(hisob.items(), key=lambda x: -x[1])[:3]:
    print(f"  {soz} — {soni}")
