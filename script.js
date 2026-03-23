let menubar = document.querySelector(".menu-bar");
let hidebar = document.querySelector(".hide-bar");
let nawigacja = document.querySelector(".nawigacjatel");

if(menubar) {
chowanie = () => {
    nawigacja.classList.toggle("suwak")
    menubar.classList.toggle("hidden")
    hidebar.classList.toggle("hidden")
    console.log('dupa') // dupa debuger nie zwracac uwagi
}

menubar.onclick = chowanie;
hidebar.onclick = chowanie;
}

let wprowadzbox = document.querySelector('.wprowadz');
let lista = document.querySelector('.listaz');
let dodaj = document.querySelector('.dodaj');
let komunikat = document.querySelector('.komunikat');

if(dodaj) {
    dodaj.onclick = function() {
        if(wprowadzbox.value == "") {
            komunikat.textContent = "Nie odnaleziono wartosci w polu wprowadzania danych"
        }
        else {
        komunikat.textContent = "";
        let tekscior = wprowadzbox.value;
        let nowypunkt = document.createElement('li');
        nowypunkt.onclick = function() {
            nowypunkt.remove();
            komunikat.textContent = "";
        }
        nowypunkt.innerText = tekscior;
        lista.appendChild(nowypunkt);
        wprowadzbox.value = ""
        console.log('dupa')}
} }


const cytaty = [
    "Kto szuka, ten najczęściej coś znajduje, niestety czasem zgoła nie to, czego mu potrzeba. - J.R.R. Tolkien, Hobbit, czyli tam i z powrotem", 
    "Głupich nie sieją, sami wschodzą. - Stephen King, Buick 8",
    "Zawsze pożyczaj pieniądze od pesymisty. Nie będzie spodziewał się ich zwrotu. - Wilde Oscar Wilde",
    "Racja jest jak dupa, każdy ma swoją. - Józef Piłsudski ",
    "Recesja jest wtedy, gdy sąsiad traci pracę. Depresja jest wtedy, gdy ty tracisz swoją. - Ronald Reagan ",
    "Jeśli myślisz, że jesteś zbyt mały, aby coś zmienić, spróbuj spać z komarem. - Dalajlama ",
    "Nie bierz życia zbyt serio. I tak nie wyjdziesz z tej historii żywy. - Marian Eile-Kwaśniewski ",
    "„Takie czasy nastały, że jak chcesz z kim mądrym pogadać, musisz rozmawiać sam ze sobą” Sokrates",
    "Żeby nie było bandyctwa, żeby nie było złodziejstwa, żeby nie było niczego. - Krzysztof Kononowicz w spocie wyborczym z 2006 roku"
];

let losuj = document.querySelector('.losuj');
let wyscytat = document.querySelector('.wyscytat');

if(losuj) {
    losuj.onclick = function() {
        let index = Math.floor(Math.random() * cytaty.length);
        wyscytat.innerText = cytaty[index];
        // console.log('dupa');
    };
}



let sekundy = 0;
let minuty = 0;
let godziny = 0;
let timer = null;

let czas = document.querySelector('.czas');
let start = document.querySelector('.startbtn');
let stop = document.querySelector('.stopbtn');
let reset = document.querySelector('.resetbtn');

function stoperan() {
    sekundy++;
    if(sekundy == 60){
        sekundy = 0;
        minuty = 1;
        if(minuty == 60) {
            minuty = 0;
            godziny++;
        }
        
    }
    let h = godziny < 10 ? "0" + godziny : godziny;
    let m = minuty < 10 ? "0" + minuty : minuty;
    let s = sekundy < 10 ? "0" + sekundy : sekundy;

    czas.innerText = h + ":" + m + ":" + s;
}

if(start) {
    start.onclick = function() {
        if (timer === null) {
        timer = setInterval(stoperan, 1000)};
    };
    stop.onclick = function() {
        clearInterval(timer);
        timer = null;
    };

    reset.onclick = function() {
        clearInterval(timer);
        timer = null;
        sekundy = 0;
        minuty = 0;
        godziny = 0;
        czas.innerText = "00:00:00";
        console.log('dupa');
    };
}

