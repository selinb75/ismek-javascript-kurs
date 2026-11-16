let q = 3; // Kullanıcıdan gelen q parametresi (Örn: 3, 5, 7 vb. deneyebilirsiniz)

// q 5'ten küçükse q kadar, 5 veya daha büyükse 1 kez çalışacak sınırı belirliyoruz.
let hedefSayisi = (q < 5 && q > 0) ? q : 1;
let sayac = 0;

if (q > 0) {
    do {
        sayac++;
        console.log(`Döngü çalıştı. Adım: ${sayac}`);
    } while (sayac < hedefSayisi);
} else {
    console.log("q 0 veya daha küçük olduğu için döngü çalıştırılmadı.");
}

