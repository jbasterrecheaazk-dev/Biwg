// 1. Kontagailuaren hasierako balioa.
let kontua = 0;

// 2. HTMLko elementuak hautatu.
const kontagailua = document.getElementById('kontagailua');
const gehitu = document.getElementById('gehitu');
const kendu = document.getElementById('kendu');

// 3. Zenbakia pantailan eguneratu.
function eguneratu() {
kontagailua.textContent = kontua;
}

// 4. Botoi bakoitzaren funtzioa.
function ZenbakiaBatu() {
    console.log ('ggg');
    kontua++;
    eguneratu();
};
function ZenbakiaKendu() {
    console.log ('ggg');
    kontua--;
    eguneratu()
};


// 5. Klik-gertaerak lotu.
gehitu.addEventListener( "click", function () {
    ZenbakiaBatu();
});
kendu.addEventListener( "click", function () {
    ZenbakiaKendu();
});
