
// console.log(12+5) //17
// console.log(13%5)//3
// let sayac = 5
// sayac+=1
// console.log("")


// console.log(17%5) ;//2
// console.log(7**3);//343
// console.log(`5 !=5 => ${ 5!==5 } `) //eşit oldugu için false   5=="5" true cunku tip donusumu yapar  5==="5" de eksin eşit olmalı "" sebebiyle aynı tip olmaz
// console.log(`5 !=5 => ${ 5!=5 } `) 
// console.log(5 === 5);     // true 
// console.log(5 === "5");   // false
// console.log("abc" === "abc"); // true
// console.log(5 === 10);    // false
// console.log(true&&true) //true  &&:and
// console.log(true || false ) //true ||: veya
// console.log((true&& false) || (false && false)) //soldan başlar t&f:t f&f:f   t ||f:f
// console.log(!true)//false
// console.log("" || "varsayılan")

// kullanici = "abcd" //en az 3 karakter olsun
// sifre1 = "123456" //en az 6 karakter olsun
// sifre2="12345"
// console.log(kullanici.length >=3 && sifre1.length>=6)//  ve en az 6 karakter true
// console.log(kullanici.length >=3 && sifre2.length>=6)// false  
// let yas=20;
// if(yas >=18){
//     console.log("ehliyet alabilrisin")
// }
// let puan =45
// if(puan >= 50){
//     console.log("geçti")
// }
// else {
//     console.log("kaldı")
// }
const readline = require(`node:readline`); //terminalden girdi alır readline sayesinde

const rl = readline.createInterface({
    input: process.stdin,  //giriş ve cıkış
        output: process.stdout
}); 
// let sayi; 
// rl.question(`sayı gir` , (answer) => {
//     sayi=answer;
//     if(sayi% 2 == 0){
//         console.log("çift")
//     }
//     else{console.log("tek")}
//     r1.close();
// });
// r1.question("Puan yaz: ", (puan) => {
//     let harf;
//     if(puan< 0 || puan >100)
//         console.log("deger gir")
//     r1.close()
//     return }

//     if (puan >= 90)
//         harf = "AA"
//     else if (puan >= 80)
//         harf = "BA"
//     else if (puan >= 70)
//         harf = "BB"
//     else if (puan >= 60)
    
//     else
//         harf = "FF"

//     console.log(`Puan: ${puan}, Harf: ${harf}`);

//     r1.close()
// })
puan = 45 ;
let durum =puan>=50 ? "geçti":"kaldı" 
console.log(`durum: ${durum}`)
r1.close()
let gun;
gunNo = Number(gunNo)

switch(gunNo){
    case 1: 
        gun ="pazartesi"
        break
    case 2:
        gun="salı"
        break
    default:
        gun ="gecersiz gun no"
        break
}
console.log(`gun ${gun}`)
let isim ="\t\t\t Selin"
console.log(`isim ${isim.trim()}`)
console.log(`isim ${isim}`)
r1.close()
    