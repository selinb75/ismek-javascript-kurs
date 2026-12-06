let GUNLER = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]
let SEHIRLER = [
    { ad: 'Istanbul', sicakliklar: [20, 22, 21, 19, 18, 17, 16] },
    { ad: 'Ankara', sicakliklar: [15, 16, 14, 13, 12, 11, 10] },
    { ad: 'Izmir', sicakliklar: [25, 26, 24, 23, 22, 21, 20] },
    { ad: 'Bursa', sicakliklar: [18, 19, 17, 16, 15, 14, 13] },
    { ad: 'Antalya', sicakliklar: [30, 31, 29, 28, 27, 26, 25] },
    { ad: 'Erzurum', sicakliklar: [5, 6, 4, 3, 2, 1, 0] }
];

let satirlar = []//bos bir tablo oluştrduk

for (let i = 0; i < SEHIRLER.length; i++) {//i sayacı 0 dan başlıyor sehirlerin uzunlugu kadar döngü devam eder  lengt sehir:6  sıra sıra i 0 dan başlar 6>0 6>1 6>2 ... 6>6 oldunca dondu durrur
    let ortalamaSicaklik = SEHIRLER[i].sicakliklar.reduce((toplam, sicaklik) => toplam + sicaklik, 0) / GUNLER.length;
    for (let j = 0; j < GUNLER.length; j++) {//Bu döngü ise haftanın 7 günü için çalışır. j:0, 1, 2, 3, 4, 5, 6  gunlerin uzunlugu :7  1<7  2>7 .. 7<7 de döngu biter 
            satirlar.push([GUNLER[j], SEHIRLER[i].ad, SEHIRLER[i].sicakliklar[j], ortalamaSicaklik])// elemanları eklıyoruz 
    }
}

let veri = new dfd.DataFrame(satirlar, { columns: ["Gun", "Sehir", "Sicaklik", "Ortalama"] })//DataFrame oluşturma columns:sutun 
//console.log(veri.toString())
let durum = document.getElementById("durum")///HTML içerisinde verilen ID'ye sahip elemanı bulur.HTML'deki id="tablo" olan tabloyu seçmiş oluyoruz.
let tablo = document.getElementById("tablo")
let tablo_govde = document.getElementById("tablo-govde")

//console.log(tablo_govde)
//DataFrame içerisindeki verileri HTML tablosuna aktarmaktır. bu fonksiyon donguusnu kurduk
function tabloyuGoster(df) {
    let dizi = df.values//let dizi = df.values
    tablo_govde.innerHTML = ""//Çünkü yeni verileri eklemeden önce eski verileri kaldırmamız gerektiği için silioruz


    for (let r = 0; r < df.shape[0]; r++) {//satır sayısını veriri df.shape DataFrame'in boyutunu verir.df.shape[0] → Satır sayısı: 42 df.shape[1] → Sütun sayısı: 3
        let satir = document.createElement("tr")//HTML'de yeni bir tablo satırı oluşturur. oluşturcagımız satıra satir dedik
        for (let c = 0; c < df.shape[1]; c++) {//. Sütunları dolaşma  Bizde 3 sütun olduğu için: yani yan yana Gün	Şehir	Sıcaklık
            let hucre = document.createElement("td")//Yeni bir tablo hücresi oluşturur. td etiketi ile td etiketi nde kiler :Salı	Istanbul	22
            hucre.innerText = dizi[r][c]//Hücreye veri yerleştirme r: Hangi satır? c: Hangi sütun? dizi[0][0]:pazartesi(1. satır 1.sutun) dizi[0][1]:istanbul(1.satır 2.sutun) dizi[0][2]:20 her 
            satir.appendChild(hucre) //Hücreyi satıra ekleme
        }
        tablo_govde.appendChild(satir)// Satırı tabloya ekleme
    }
}
//hidden özelliği, HTML elementinin gizli olup olmadığını belirler.
tablo.hidden = false//false → Tabloyu göster.
tabloyuGoster(veri.head(5)) //ilk be degerii gönder
//tabloyuGoster(veri.tail(5))

console.log(`Veri çerçevesi boyutu: ${veri.shape[0]} satır, ${veri.shape[1]} sütun`)//Veri çerçevesinin boyutunu yazdırma
//otomatik kaydetme komutu
//komutlar sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"vi ~/.zshrc ZSH_THEME="agnoster"


let sehirSec = document.getElementById("sehir");// Şehirleri seçme işlemi, HTML içerisindeki id="sehir" olan elemanı seçiyoruz.



let sehirler = veri["Sehir"].unique().values;//Benzersiz şehirleri alma

for (let i = 0; i < sehirler.length; i++) { //Şehirler bitene kadar devam et. sehirler uzunlugu:6 0<6 1<6   6<6 da biter dönbgu

    let secenek = document.createElement("option");//opsiyon olark secmek için option etiketiyle yazılanları create etttik

    secenek.value = sehirler[i];//
    secenek.innerText = sehirler[i];

    sehirSec.appendChild(secenek);//
}
//Kullanıcı açılır listeden bir şehir seçtiğinde, sadece o şehre ait verileri tabloda göstermektir.
sehirSec.addEventListener("change",
     function () {//"change" → Seçim değiştiğinde çalışır.
      //  secilenSehir= 
    let filtreliVeri = veri.loc({ rows: veri["Sehir"].eq(sehirSec.value) });//Yani kullanıcı başka bir şehir seçerse fonksiyon çalışır.
    tabloyuGoster(filtreliVeri);
})
console.log(veri);
console.log(veri.columns);
console.log(veri.shape); 

//for in for of farkı for in:Bir nesnenin (object) anahtarlarını dolaşır. Array üzerinde de indeksleri verir.
//for of:Array, string, Map gibi iterable yapılarının değerlerini dolaşır.
/////////////////////////////////////////////////////////////
//sehirlerin ortlama sıcaklıgını bulup ortalama sutununa ekleyelim
let toplamlar = {} //anahtar deger 
let adetler = {} //istanbul sehri için akc adet sıcaklık var gibi
let sehirDizi = veri['Sehir'].values
console.log(sehirler)
let dereceDizi = veri['Sicaklik'].values
for (let i = 0; i < sehirler.length; i++) {
    console.log(`${sehirler[i]} sicaklik:${dereceDizi[i]}`)

}
// let toplam=0
// let ankara=veri.loc({rows:veri["Sehir"].eq('Ankara')}).values
// for (let [gun,sehir,sicaklik] of ankara)

// {

//     console.log(sehir,sicaklik)
//     toplam+=sicaklik

// }
//console.log(toplam/ankara.length) //91/7:13
//tüm sehirlerin ortalamasını bul


let ortalamalar = [];

for (let sehirAdi of sehirler) {
    let filter_values = veri.loc({
        rows: veri["Sehir"].eq(sehirAdi)
    }).values;

    let toplam = 0;

    for (let [gun, sehir, sicaklik] of filter_values) {
        toplam += sicaklik;
    }

    let ortalama = toplam / filter_values.length;

    ortalamalar.push([sehirAdi, ortalama.toFixed(2)]);
}

let yeni_liste = [];

for (let [sehir, ortalama] of ortalamalar) {
    let filter_values = veri.loc({
        rows: veri["Sehir"].eq(sehir)
    }).values;

    for (let i = 0; i < filter_values.length; i++) {
        yeni_liste.push(ortalama);
    }
}

veri.addColumn("ortalama", yeni_liste, { inplace: true });

console.log(veri['ortalama']);

tabloyuGoster(veri.head(10))
const durum2 = document.getElementById("durum");
durum2.textContent = "Mesaj gönderiliyor...";
//2.yol
async function durumDegistir(anlik_durum){
    durum.textContent=anlik_durum
    await sleep(2)

}
await durumDegistir("Mesaj gönderiliyor..")
sleep(2).then(()=>durumDegistir())
//max min sıcaklık degerleri bul
await durumDegistir("ortalama sutunu eklendi")
//const minsicaklik = Math.min(...sicakliklar); 
//const maxsicaklik = Math.max(...sicakliklar);
let sortedVeri = veri.sortValues("Sicaklik");

// 2. En düşük sıcaklığa sahip satırdaki değerleri dizi (array) olarak parçalayın:
let [gun, sehir, sicaklik, ortalama] = sortedVeri.head(1).values[0];
console.log(`${sehir} şehri: ${sicaklik} sıcaklık`);
//[gun, sehir, sicaklik, ortalama] = sortedVeri.tail(1).values[0];
//en sıcka sehir en soguk sehir kutuya yazdırma

let sicak_kart=document.getElementById("sicak-kart")
let soguk_kart=document.getElementById("soguk-kart")
sicak_kart.textContent= sicaklik
// En sıcak kart için


 let enKucuk = veri.sortValues("Sicaklik").head(1).values[0];
  let enBuyuk = veri.sortValues("Sicaklik").tail(1).values[0];
  sicak_kart.textContent=enBuyuk[2]
  soguk_kart.textContent=enKucuk[2]
  document.getElementById("sicak-kart").innerText =
    `${sicakSehir} (${sicaklik}°C - ${gun})`;

document.getElementById("soguk-kart").innerText =
    `${sogukSehir} (${sogukluk}°C - ${gun2})`;
    