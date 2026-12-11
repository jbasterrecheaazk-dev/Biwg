// 1. HTMLko elementuak hautatu.
const elementua = document.getElementById('elementua');
const gehitu = document.getElementById('gehitu');
const zerrenda = document.getElementById('zerrenda');

// 2. Elementu berri bat sortu eta zerrendan gehitu.
function ElementuaListatu() {
    //console.log ('ggg');
    //zerrenda.insertAdjacentElement(elementua);
    if (elementua.textContent !== "") {
        const li = document.createElement("li");
        li.textContent = elementua;
        zerrenda.appendChild(li);
        elementua.textContent = "";

    // Hutsik badago, ez dugu elementurik gehituko.
    } else {
        console.log ('ggg');
    }
};

// 3. Botoia sakatzean, funtzioa exekutatu.
gehitu.addEventListener( "click", function () {
    ElementuaListatu();
});