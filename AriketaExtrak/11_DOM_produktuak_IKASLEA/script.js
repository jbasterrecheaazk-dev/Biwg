// 1. Produktuak array batean gordetzen ditugu.
const produktuak = ["aaa", "eee", "iii", "ooo", "uuu"];

// 2. HTMLko botoia eta zerrenda hautatzen ditugu.
const botoia = document.getElementById('erakutsiBotoia');
const lista = document.getElementById('produktuenZerrenda');
const zerrenda = document.getElementById('produktuenZerrenda');
//const li = document.createElement("li");

// 3. Produktu bakoitzerako li elementu bat sortzen dugu.
function ArrayaListatu() {
	produktuak.forEach((produktua)=> {
	const li = document.createElement("li");
	li.textContent = produktua;
	zerrenda.appendChild(li);
	console.log(produktua);
	});
	/*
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
	*/
}

// Aurreko zerrenda garbitu, ez bikoizteko.

// 4. Botoia sakatzean funtzioa exekutatzen dugu.
botoia.addEventListener( "click", function () {
    ArrayaListatu();
});