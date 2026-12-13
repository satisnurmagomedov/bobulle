var total = 45;
var numero = 1;

var diapo = document.getElementById("diapo");
var objet = document.getElementById("objet");
var demarrer = document.getElementById("demarrer");
var jeu = document.getElementById("jeu");
var mot = document.getElementById("mot");
var neige = document.getElementById("neige");

// les images à ajouter sur certaines diapos
var objets = {
  3: "cadeau",
  4: "parchemin",
  8: "teleporteur",
  14: "affiche",
  21: "teleporteur",
  32: "dessin",
  34: "teleporteur"
};

function afficher() {
  diapo.src = "diapos/" + numero + ".webp";

  var nom = objets[numero];
  if (nom) {
    objet.src = nom + ".png";
    objet.className = nom;
    objet.hidden = false;
  } else {
    objet.hidden = true;
  }

  demarrer.hidden = numero != 1;

  jeu.hidden = numero != 28;
  if (numero == 28) {
    mot.focus();
  }

  neige.innerHTML = "";
  if (numero == 45) {
    faireNeiger();
  }

  // charge la diapo suivante en avance
  if (numero < total) {
    new Image().src = "diapos/" + (numero + 1) + ".webp";
  }
}

function suivante() {
  if (numero < total) {
    numero++;
    afficher();
  }
}

function faireNeiger() {
  for (var i = 0; i < 80; i++) {
    var flocon = document.createElement("span");
    flocon.className = "flocon";
    flocon.textContent = "❄";
    flocon.style.left = Math.random() * 100 + "%";
    flocon.style.fontSize = 10 + Math.random() * 20 + "px";
    flocon.style.animationDuration = 4 + Math.random() * 6 + "s";
    flocon.style.animationDelay = -Math.random() * 10 + "s";
    neige.appendChild(flocon);
  }
}

diapo.onclick = function () {
  // sur ces diapos il faut cliquer sur le bouton, l'image ou écrire le mot
  var bloque = numero == 1 || numero == 28 ||
    objets[numero] == "cadeau" || objets[numero] == "teleporteur";

  if (!bloque) {
    suivante();
  }
};

objet.onclick = suivante;
demarrer.onclick = suivante;

jeu.onsubmit = function (e) {
  e.preventDefault();
  var reponse = mot.value.trim().toLowerCase().replace("î", "i");
  mot.value = "";

  if (reponse.startsWith("pi")) {
    suivante();
  }
};

// charge les images en avance
for (var n in objets) {
  new Image().src = objets[n] + ".png";
}

afficher();
