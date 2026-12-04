// 1. HTMLko elementuak hautatu.
const erakutsi = document.getElementById('erakutsi');
const ezkutatu = document.getElementById('ezkutatu');
const mezua = document.getElementById('mezua');

// 2. Mezua erakusteko funtzioa.
function Merakutsi() {
    console.log ('ggg');
    //mezua.classl.display = 'show';
    mezua.style.display = 'block';
};

// 3. Mezua ezkutatzeko funtzioa.
function Mezkutatu() {
    console.log ('fff');
    //mezua.style.display = 'hidden';
    mezua.style.display = 'none';
};

// 4. Botoiak eta funtzioak lotu.
erakutsi.addEventListener( "click", function () {
    Merakutsi();
});
ezkutatu.addEventListener( "click", function () {
    Mezkutatu();
});