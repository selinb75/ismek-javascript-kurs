// //Bir sayının rakamlarının her birine tam bölünebilmesi
// function rakamlarinaBolunurMu(sayi) {
//     let rakamlar = String(sayi).split("");  //1 ,1

//     for (let rakam of rakamlar) {  //let rakamlar = ["1", "2", "8"]; rakam:1  bolen:1  rakamını al

//         let bolen = Number(rakam); 

//         if (bolen === 0 || sayi % bolen !== 0) { //sayı :11 %1 e tam bolunuyormu 
//             return false;//bölunmuyorsa false
//         }
//     }

//     return true;
// }

// console.log(rakamlarinaBolunurMu(11));  // true
// console.log(rakamlarinaBolunurMu(12));  // true
// console.log(rakamlarinaBolunurMu(128)); // true
// console.log(rakamlarinaBolunurMu(123)); // false
//2.yol
//123 rakamalrını bul listeye ekle ilk 10 a bol kalan 3  kalanı al 120yi 10 abol 12 yi 10 abol kalan sıradaki 2.sayıyı veriri 12-2 10/10 :1  1 10 dan kucuk dongu biter
// function bolme(sayi2){
       
//         let kalan,bolum=0
//         let a =[]
//         while (true) {
//             if(sayi2<10){
//                 a.push(sayi2)
//                 break  }
//             kalan = sayi2 % 10;
//             a.push(kalan);
//             sayi2=sayi2-kalan //123-3 :120
//             sayi2=sayi2/10
            
//                 }
//         return a;
// }               
// console.log(bolme(123));

// import inquirer from 'inquirer';

// const cevap = await inquirer.prompt([
//     {
//         type: 'number',
//         name: 'sayi2',
//         message: 'Bir sayı giriniz:'
//     }
// ]);


// let a=[]
// let kosulSaglaniyormu=true =sayi2===0 ? false:true
// for(let i of  a){
//     if(i!=0 && sayi2 % i !=0){
//         kosulSaglaniyormu=false
//         break
//     }
// }
// console.log(`kosul saglanıyor ${kosulSaglaniyormu}`)





// const notlar = [ 45, 70, 88, 92, 60, 55];
// console . log ( "İlk 90+ not: " + notlar . find ( function ( not ) { return not >= 90;}));
// console . log ( "Sırası : " + notlar . findIndex ( function ( not ) { return not >=
// 90;}));
// console . log ( "İlk 100+ : " + notlar . find ( function ( not ) { return not > 100 ;}));
// console . log ( "Sırası : " + notlar . findIndex ( function ( not ) { return not >
// 100;}));
// //find findindex fonksiyonu
// let isimler = ["Ayşe", "Mehmet", "Ali", "Fatma", "Ahmet", "Zeynep", "Mustafa", "Elif", "Emre", "Can","Ayşe"];

// let aranan = isimler.find((eleman) => {
//     return eleman == 'Ayşe';
// });

// console.log(`Aranan: ${aranan}`);

// let arananIndex = isimler.findIndex((eleman) => {
//     return eleman == 'Ayşe';
// });

// console.log(`Aranan index: ${arananIndex}. değer = ${isimler[arananIndex]}`);
// //some every fonskiyonları
// //some(kural) : en az bir eleman kuralı sağlıyorsa true .
// //every(kural) : tüm elemanlar kuralı sağlıyorsatrue ; tek bir aykırı eleman sonucu false yapar.

// console.log(`Dizi elemanları 4'ten büyük mü? ${
//     isimler.every((eleman) => {
//         return eleman.length >= 4;
//     })
// }`);

// console.log(`en az biri 5 den buyukmu ${
//     isimler.some((eleman) => {
//         return eleman.length >= 5;
//     })
// }`);

// console.log(isimler.reduce((eleman,sonuc)=> {return [eleman,sonuc].join('/n')},'' ))
// let sayiDizisi = [9,10,4,2,11,122,3,1];
// let ciftToplam = sayiDizisi.reduce((toplam, eleman) => {
//     return eleman % 2 === 0 ? toplam + eleman : toplam;
// }, 0);


// console.log(sayiDizisi.sort((a,b)=>a-b))
// console.log(`Çift sayıların toplamı: ${ciftToplam}`);


//objeler
// let info = {
//     ad: "muhammet",
//     soyad: "ozturk"
// };

// console.log(info);

// info.ad = "hasan";

// console.log(`Adı: ${info.ad}\nSoyadı: ${info.soyad}`);

// let { ad, soyad } = info;

// console.log(`Adı: ${ad}\nSoyadı: ${soyad}`);

// console.log(ad);
// console.log(soyad);

// info.sehir='istanbul'
// console.log(info)
// info['yas']=34
// console.log(info)
// delete info.yas//yas bilgisini sil
// console.log(info)
// console.log(`ad ozelliği varmı ${info.hasOwnProperty('ad')}`)
// console.log(`ad ozelliği ${'ad'in info}`)
// let info={...info,tanit: function tanit() {return `adi ${this.ad} soyadi:${this.soyadi} `}}; //this nesnenin adrewsini işaret eder
// console.log(info.tanit())
// console.log(info.telefon?.length)
// // ?. sayesinde JavaScript şunu yapıyor:

// "Telefon özelliği yoksa .length özelliğine erişmeye çalışma, sadece undefined döndür."
// info.iletisim={sehir:"istanbul",telefon:"0165655"}
// console.log(info)
// console.log("iletişim bilgileri")
// console.log("telefon:")
// console.log(info.iletisim.telefon)
//toplam birim maliyeti toplam maliyet bul
//Toplam maliyet=Fiyat×Stok
// const urunler =
//     [
//     {ad:"klavye",fiyat:450,stok:12},
//     {ad:"fare",fiyat:280,stok:4},
//     {ad:"monitor",fiyat:5200,stok:4}
// ];
// let toplambirimMaliyet=0
// let toplamMaliyet=0
// for(let urun of urunler){
//     console.log(urun) //urunler:[0].ad klavye fare monitor urun:klavye 

//     toplambirimMaliyet += urun.fiyat;
//     toplamMaliyet += urun.fiyat * urun.stok;
// }
// console.log("Toplam birim maliyet: " + toplambirimMaliyet);
// console.log("Toplam maliyet: " + toplamMaliyet);
// //2.yol
// let toplamBirimMaliyet2=urunler.reduce((toplam,urun)=>toplam+urun.fiyat,0)
// let toplamMaliyet2=urunler.reduce((toplam,urun)=>toplam+(urun.fiyat*urun.stok),0)
// console.log("Toplam birim maliyet: " + toplamBirimMaliyet2);
// console.log("Toplam maliyet: " + toplamMaliyet2);
// console.log(Object.keys(urunler[0]))//urunler dizisinin 0. indexindeki objenin keylerini verir
// console.log(Object.values(urunler[0]))//urunler dizisinin 0. indexindeki objenin value verir
// console.log(Object.entries(urunler[0]))//urunler dizisinin 0. indexindeki objenin key value verir
// for(let [key,value] of Object.entries(urunler[0])){
//     console.log(key,':',value)
// }
function Araba(marka,yil,fiyat){
    this.marka = marka
    this.yil = yil
    this.fiyat = fiyat
}

Araba.prototype.tanit = function(){
    return `Marka: ${this.marka}, Yil: ${this.yil}, Fiyat: ${this.fiyat}`
}

let porcshe = new Araba('porcshe',2024,1000)
let bmw = new Araba('BMW', 2023, 800)//nesne oluşturma  //{ marka: 'BMW',yil: 2023, fiyat: 800}  
let egea = new Araba('EGEA',2000,600)

let arabalar = [porcshe,bmw,egea]
for(let araba of arabalar){
    console.log(araba.tanit())
}

let {marka,yil,fiyat} = porcshe
console.log(`Marka: ${marka}, Yil: ${yil}, Fiyat: ${fiyat}`)

let {marka:porcshe_marka, yil:porcshe_yil, fiyat:porcshe_fiyat, porcshe_guc=0} = porcshe
console.log(`Marka: ${porcshe_marka}, Yil: ${porcshe_yil}, Fiyat: ${porcshe_fiyat}, Guç: ${porcshe_guc}`)
