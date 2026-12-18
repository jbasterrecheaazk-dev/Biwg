// 1. HTMLko elementuak hautatu.
const elementua = document.getElementById('elementua');
const gehitu = document.getElementById('gehitu');
const zerrenda = document.getElementById('zerrenda');

// 2. Elementu berri bat sortu eta zerrendan gehitu.
function ElementuaListatu() {
    //console.log ('ggg');
    //zerrenda.insertAdjacentElement(elementua);
    if (elementua.value !== "") {
        const li = document.createElement("li");

        li.value = elementua.textContent;
        zerrenda.appendChild(li);
        
        elementua.value = "";

    // Hutsik badago, ez dugu elementurik gehituko.
    } else {
        console.log ('ggg');
    }
};

// 3. Botoia sakatzean, funtzioa exekutatu.
gehitu.addEventListener( "click", function () {
    ElementuaListatu();
});