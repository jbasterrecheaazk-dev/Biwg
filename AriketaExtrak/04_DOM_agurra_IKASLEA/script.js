// 1. HTMLko botoia eta emaitzaren eremua hautatu.
const emaitza = document.getElementById("emaitza");
const agurtu = document.getElementById("agurtu");

// 2. Botoia sakatzean exekutatuko den funtzioa. 
function Agurra() {
    emaitza.textContent = "Agur.";
    console.log ('fff');
    
};

// 3. Botoiaren klik egitea funtzioarekin lotu.
agurtu.addEventListener( "click", function () {
    Agurra();
});