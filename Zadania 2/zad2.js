let licznikPrzesylek = 0;
let lacznyKoszt = 0;

function kosztDostawy(waga, odleglosc, wartoscPrzesylki, ekspres = false) {
    let kosztBazowy = 15;
    let doplataWaga = waga > 2 ? (waga - 2) * 2 : 0;
    let rabatOdleglosci = Math.min(Math.floor(odleglosc / 100) * 0.05, 0.5);
    let kosztPoRabacie = kosztBazowy + doplataWaga;
    kosztPoRabacie -= kosztPoRabacie * rabatOdleglosci;
    if (ekspres) {
        kosztPoRabacie *= 3;
    }
    let ubezpieczenie = Math.max(wartoscPrzesylki * 0.01, 5);
    let kosztCalkowity = kosztPoRabacie + ubezpieczenie;
    kosztCalkowity = Math.round(kosztCalkowity * 100) / 100;
    ++licznikPrzesylek;
    lacznyKoszt += kosztCalkowity;
    return kosztCalkowity;
}

function sredniKoszt() {
    return licznikPrzesylek === 0 ? 0 : Math.round((lacznyKoszt / licznikPrzesylek) * 100) / 100;
}

function oszczednosci(przyStandardzie, przyRabatowych) {
    return Math.round((przyStandardzie - przyRabatowych) * 100) / 100;
}

function porownajOpcje(waga, odleglosc, wartoscPrzesylki) {
    let standard = kosztDostawy(waga, odleglosc, wartoscPrzesylki, false);
    let ekspres = kosztDostawy(waga, odleglosc, wartoscPrzesylki, true);
    return {
        standard,
        ekspres,
        roznica: Math.round((ekspres - standard) * 100) / 100
    };
}

let scenariusze = [
    { waga: 1.5, odleglosc: 50, wartosc: 200, ekspres: false },
    { waga: 3, odleglosc: 250, wartosc: 500, ekspres: true },
    { waga: 5, odleglosc: 600, wartosc: 1000, ekspres: false },
    { waga: 2, odleglosc: 120, wartosc: 50, ekspres: true }
];

for (let s of scenariusze) {
    let koszt = kosztDostawy(s.waga, s.odleglosc, s.wartosc, s.ekspres);
    console.log("Koszt dostawy:", koszt);
}

console.log("Liczba przesyłek:", licznikPrzesylek);
console.log("Średni koszt:", sredniKoszt());

let oszczednosc1 = oszczednosci(
    kosztDostawy(5, 600, 1000, false),
    kosztDostawy(5, 600, 1000, false) - 50
);
console.log("Oszczędności klienta:", oszczednosc1);

console.log("Porównanie opcji dostawy dla 3 kg, 250 km, 500 PLN:", porownajOpcje(3, 250, 500));
