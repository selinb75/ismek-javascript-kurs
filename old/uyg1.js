
// import { input, select } from '@inquirer/prompts';

// let alisverisListesi = [];
// let cevap;
// let param;

// function ekle(param) {
//     alisverisListesi.push(param);
//     console.log(`${param} listeye eklendi.`);
// }

// function sil(param) {
//     const index = alisverisListesi.indexOf(param);

//     if (index !== -1) {
//         alisverisListesi.splice(index, 1);
//         console.log(`${param} listeden silindi.`);
//     } else {
//         console.log(`${param} listede bulunamadı.`);
//     }
// }

// while (true) {
//     cevap = await select({
//         message: 'Yapmak istediğiniz işlemi seçiniz:',
//         choices: [
//             {
//                 name: 'Ekle',
//                 value: 'ekle',
//                 description: 'Listeye ürün ekle'
//             },
//             {
//                 name: 'Sil',
//                 value: 'sil',
//                 description: 'Listeden ürün sil'
//             },
//             {
//                 name: 'Çıkış',
//                 value: 'cikis',
//                 description: 'Uygulamadan çıkış yap'
//             }
//         ]
//     });

//     if (cevap === 'cikis') {
//         break;
//     }

//     param = await input({
//         message: 'Ürün adını giriniz:'
//     });

//     switch (cevap) {
//         case 'ekle':
//             ekle(param);
//             break;
//         case 'sil':
//             sil(param);
//             break;
//     }

//     console.log('Alışveriş listeniz:', alisverisListesi);
// }

// console.log('Uygulamadan çıkıldı.');
// console.log('Son alışveriş listeniz:', alisverisListesi);

// console.log('cevap', cevap);

// let dizi = [45, 70, 88, 92, 60, 55];

// console.log(dizi.includes(55)); // true

// let ikikati = dizi.forEach(function (eleman, sirasi) {
//     console.log(`eleman: ${eleman}, indis: ${sirasi}`);
// });

// console.log(`orjinaldizi: ${dizi}`);
// console.log(`iki kati: ${ikikati}`); // undefined dönecektir çünkü forEach değer döndürmez

// toplam = 0; 
// dizi.forEach((e, i) => toplam = toplam + e);
// console.log(`toplam: ${toplam}`);


// let ikikati = dizi.map(function ikikati(e) {
//     return e * 2;
// });


// console.log(dizi.filter(function filtre (e>80)))
// let filtered =await dizi.filter(function filter(e){
//     return 
// })
let dizi=["Ahmet","Mehmet","Veli","Ayşe","Zehra"]
                                

let buyukHarfler = dizi.map(isim => isim.toUpperCase());
console.log(buyukHarfler); 
// Çıktı: ["AHMET", "MEHMET", "VELİ", "AYŞE", "ZEHRA"]

// Tüm harfleri KÜÇÜK harf yapma
let kucukHarfler = dizi.map(isim => isim.toLowerCase()); 
console.log(kucukHarfler);

let aHarfiOlanlar = dizi.filter(isim => isim.toLowerCase().includes('a'));
console.log(aHarfiOlanlar);

//[120, 45.5, 300, 60, 25] dizisindeki her fiyata yüzde 20 KDV ekleyip yeni bir dizi üretin; yeni diziyi
//yazdırın ve asıl dizinin değişmediğini kanıtlayın
//map bir dizinin her bir elemanını belirli bir işlemden geçirerek tamamen yeni bir dizi oluşturmak için kullanılır.
let fiyatlar = [120, 45.5, 300, 60, 25]
let kdv = fiyatlar.map(function(fiyat)
{
    return fiyat *1.2;//kdv tutarını bulmak için fiyat+fiyat*0,2 (%20)
})
console.log("KDV'li: " + kdv.join(", "));
console.log("Asıl : " + fiyatlar.join(", ")); 
