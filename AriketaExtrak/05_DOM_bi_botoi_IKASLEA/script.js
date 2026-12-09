// 1. HTMLko bi botoiak eta emaitzaren eremua hautatu.
const agurtu = document.getElementById('agurtu');
const agurtuAmaitu = document.getElementById('agurtuAmaitu');
const emaitza = document.getElementById('emaitza');
// 2. Lehen botoiaren funtzioa.
function B1() {
    emaitza.textContent = "Agur.";
    console.log ('fff');
};


// 3. Bigarren botoiaren funtzioa.
function B2() {
    emaitza.textContent = "Kaixo.";
    console.log ('ggg');
};


// 4. Botoi bakoitza bere funtzioarekin lotu.
agurtu.addEventListener( "click", function () {
    B1();
});
agurtuAmaitu.addEventListener( "click", function () {
    B2();
});