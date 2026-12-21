import random

son = random.randint(1, 100)
urinish = 0
print("Men 1 dan 100 gacha son o'yladim.")

while True:
    try:
        javob = input("Taxminingiz: ").strip()
    except EOFError:
        print("\nO'yin tugadi.")
        break
    if not javob.isdigit():
        print("Faqat son yozing.")
        continue
    urinish += 1
    taxmin = int(javob)
    if taxmin == son:
        print(f"Topdingiz! {urinish} urinishda.")
        break
    if taxmin < son:
        print("Kattaroq.")
    else:
        print("Kichikroq.")
