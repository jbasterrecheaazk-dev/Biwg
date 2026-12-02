// 1. HTMLko elementuak hautatu.
const erakutsi = document.getElementById('erakutsi');
const ezkutatu = document.getElementById('ezkutatu');
const mezua = document.getElementById('mezua');

// 2. Mezua erakusteko funtzioa.
function Merakutsi() {
    console.log ('ggg');
    //mezua.classl.display = 'show';
    mezua.style.visibility = 'visible';
};

// 3. Mezua ezkutatzeko funtzioa.
function Mezkutatu() {
    console.log ('fff');
    //mezua.style.display = 'hidden';
    mezua.classList.toggle = 'hidden';
};

// 4. Botoiak eta funtzioak lotu.
erakutsi.addEventListener( "click", function () {
    Merakutsi(mezua);
});
ezkutatu.addEventListener( "click", function () {
    Mezkutatu(mezua);
});