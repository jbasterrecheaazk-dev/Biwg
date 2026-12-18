// 1. HTMLko elementuak hautatu.
const elementua = document.getElementById('elementua');
const gehitu = document.getElementById('gehitu');
const zerrenda = document.getElementById('zerrenda');
const sarrera = document.querySelectorAll('.sarrera');
const botoia = document.createElement("button");

// 2. Elementu berri bat sortu eta zerrendan gehitu.
function ElementuaListatu() {
    //console.log ('ggg');
    //zerrenda.insertAdjacentElement(elementua);
    if (elementua.value !== "") {
        const li = document.createElement("li");
        botoia.type = "button";
        botoia.textContent = "Ezabatu";
        botoia.style.backgroundColor = "red";
        botoia.style.justifyContent = "right";
        li.textContent = elementua.value;
        zerrenda.appendChild(botoia);
        zerrenda.appendChild(li);
        elementua.value = "";
    // Hutsik badago, ez dugu elementurik gehituko.
    } else {
        console.log ('ggg');
    }
};
function ElementuaEzabatu() {

};
// 3. Botoia sakatzean, funtzioa exekutatu.
gehitu.addEventListener( "click", function () {
    ElementuaListatu();
});
botoia.addEventListener( "click", function () {
    ElementuaEzabatu();
});