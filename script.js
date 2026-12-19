// nb diapos
var total = 45;
var numero = 1;

var diapo = document.getElementById("diapo");
var objet = document.getElementById("objet");
var demarrer = document.getElementById("demarrer");
var jeu = document.getElementById("jeu");
var mot = document.getElementById("mot");
var neige = document.getElementById("neige");

// items, localisation + nom

var objets = {
  3: "cadeau",
  4: "parchemin",
  8: "teleporteur",
  14: "affiche",
  21: "teleporteur",
  32: "dessin",
  34: "teleporteur"
};

// fin et neige
var diapoNeige = 45;

// marabou
var diapoJeu = 28;


// affichage diapos
function afficher() {
  diapo.src = numero + ".webp";

  // item
  var nom = objets[numero];
  if (nom) {
    objet.src = nom + ".png";
    objet.className = nom;
    objet.hidden = false;
  } else {
    objet.hidden = true;
  }

  // diapo 1
  demarrer.hidden = (numero != 1);

  // marabou diapo 28
  jeu.hidden = (numero != diapoJeu);
  if (numero == diapoJeu) {
    mot.focus();
  }

  // neige diapo fin
  neige.innerHTML = "";
  if (numero == diapoNeige) {
    faireNeiger();
  }

  // suivi des diapos
  if (numero < total) {
    new Image().src = (numero + 1) + ".webp";
  }
}


function suivante() {
  if (numero < total) {
    numero = numero + 1;
    afficher();
  }
}

// neige
function faireNeiger() {
  for (var i = 0; i < 80; i++) {
    var flocon = document.createElement("span");
    flocon.className = "flocon";
    flocon.innerHTML = "❄";
    flocon.style.left = Math.random() * 100 + "%";
    flocon.style.fontSize = (10 + Math.random() * 20) + "px";
    // vitesse : entre 4 et 10 secondes pour tomber
    flocon.style.animationDuration = (4 + Math.random() * 6) + "s";
    flocon.style.animationDelay = "-" + Math.random() * 10 + "s";
    neige.appendChild(flocon);
  }
}


// passer à la suite
diapo.onclick = function () {
  // clics spécifiques
  if (numero == 1 || numero == diapoJeu) {
    return;
  }

  if (objets[numero] == "cadeau" || objets[numero] == "teleporteur") {
    return;
  }
  suivante();
};


objet.onclick = suivante;
demarrer.onclick = suivante;

jeu.onsubmit = function (event) {
  event.preventDefault();

  var reponse = mot.value.trim().toLowerCase();
  reponse = reponse.replace("î", "i");
  mot.value = "";

  // marabou
  if (reponse.startsWith("pi")) {
    suivante();
  }
};

// items
var noms = ["cadeau", "parchemin", "teleporteur", "affiche", "dessin"];
for (var i = 0; i < noms.length; i++) {
  new Image().src = noms[i] + ".png";
}

afficher();
