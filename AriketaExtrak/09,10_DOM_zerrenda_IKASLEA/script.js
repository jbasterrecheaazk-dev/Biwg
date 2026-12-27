// 1. HTMLko elementuak hautatu.
const elementua = document.getElementById('elementua');
const gehitu = document.getElementById('gehitu');
const zerrenda = document.getElementById('zerrenda');
const sarrera = document.querySelectorAll('.sarrera');
let botoia = "n";
let li = document.createElement("li");

// 2. Elementu berri bat sortu eta zerrendan gehitu.
function ElementuaListatu() {
    //console.log ('ggg');
    //zerrenda.insertAdjacentElement(elementua);
    if (elementua.value !== "") {
        li = document.createElement("li");
        botoia = document.createElement("button");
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
    /*
    console.log ('ggg');
    document.querySelectorAll("li").forEach((li) => li.remove());
    */
   li = document.createElement("li");
   botoia = document.createElement("button");
   botoia.type = "button";
   botoia.textContent = "Ezabatu";
   botoia.style.backgroundColor = "red";
   botoia.style.justifyContent = "right";
   li.textContent = elementua.value;
   zerrenda.appendChild(botoia);
   zerrenda.appendChild(li);
   elementua.value = "";
};
// 3. Botoia sakatzean, funtzioa exekutatu.
gehitu.addEventListener( "click", function () {
    ElementuaListatu();
});
botoia.addEventListener( "click", function () {
    ElementuaEzabatu();
});