const readline = require('node:readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function hesapMakinesi() {
    rl.question("Birinci sayıyı gir: ", (sayi1) => {
        rl.question("İkinci sayıyı gir: ", (sayi2) => {
            rl.question("İşlemi gir (+, -, *, /): ", (isim) => {
                let sonuc;
                const sayi1Num = Number(sayi1);
                const sayi2Num = Number(sayi2);

                switch (isim) {
                    case "+":
                        sonuc = sayi1Num + sayi2Num;
                        break;

                    case "-":
                        sonuc = sayi1Num - sayi2Num;
                        break;

                    case "*":
                        sonuc = sayi1Num * sayi2Num;
                        break;

                    case "/":
                        if (sayi2Num === 0) {
                            console.log("Hata: İkinci sayı 0 olamaz.");
                        } else {
                            sonuc = sayi1Num / sayi2Num;
                        }
                        break;

                    default:
                        console.log("Geçersiz işlem!");
                        break;
                }

                if (sonuc !== undefined) {
                    console.log("Sonuç:", sonuc);
                }

                rl.close();
            });
        });
    });
}

hesapMakinesi();