// 1. HTMLko elementuak hautatu.
const izena = document.getElementById('izena');
const erakutsi = document.getElementById('erakutsi');
const emaitza = document.getElementById('emaitza');
// 2. Botoia sakatzean exekutatuko den funtzioa.
function TextuaImprimatu() {
    console.log ('ggg');
    emaitza.textContent = "Kaixo, " + izena.value + "!";
};

// 3. Botoiaren klik gertaera lotu.
erakutsi.addEventListener( "click", function () {
    TextuaImprimatu();
});