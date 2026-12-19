// nombre de diapos (1.webp, 2.webp...), à changer si j'en ajoute
var total = 45;
var numero = 1;

var diapo = document.getElementById("diapo");
var objet = document.getElementById("objet");
var demarrer = document.getElementById("demarrer");
var jeu = document.getElementById("jeu");
var mot = document.getElementById("mot");
var neige = document.getElementById("neige");

// les images ajoutées : numéro de la diapo, puis nom du png
// pour déplacer une image je change juste le numéro
var objets = {
  3: "cadeau",
  4: "parchemin",
  8: "teleporteur",
  14: "affiche",
  21: "teleporteur",
  32: "dessin",
  34: "teleporteur"
};

// diapo où on met la neige
var diapoNeige = 45;

// diapo du jeu du marabout
var diapoJeu = 28;


// affiche la bonne diapo et ce qui va avec
function afficher() {
  diapo.src = numero + ".webp";

  // image ajoutée ?
  var nom = objets[numero];
  if (nom) {
    objet.src = nom + ".png";
    objet.className = nom;
    objet.hidden = false;
  } else {
    objet.hidden = true;
  }

  // bouton démarrer seulement sur la 1
  demarrer.hidden = (numero != 1);

  // mini jeu seulement sur la 28
  jeu.hidden = (numero != diapoJeu);
  if (numero == diapoJeu) {
    mot.focus();
  }

  // neige seulement sur la dernière
  neige.innerHTML = "";
  if (numero == diapoNeige) {
    faireNeiger();
  }

  // je charge déjà la suivante pour pas avoir de blanc
  if (numero < total) {
    new Image().src = (numero + 1) + ".webp";
  }
}

// passe à la diapo d'après
function suivante() {
  if (numero < total) {
    numero = numero + 1;
    afficher();
  }
}

// crée les flocons : 80 = nombre de flocons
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


// clic sur la diapo
diapo.onclick = function () {
  // ici on ne peut pas avancer en cliquant sur le fond
  if (numero == 1 || numero == diapoJeu) {
    return;
  }
  // pareil quand il y a le cadeau ou un téléporteur
  if (objets[numero] == "cadeau" || objets[numero] == "teleporteur") {
    return;
  }
  suivante();
};

// clic sur une image ajoutée ou sur le bouton
objet.onclick = suivante;
demarrer.onclick = suivante;

// quand on appuie sur entrée dans le jeu
jeu.onsubmit = function (event) {
  event.preventDefault();

  var reponse = mot.value.trim().toLowerCase();
  reponse = reponse.replace("î", "i");
  mot.value = "";

  // si le mot commence par pi on avance, sinon on efface juste
  if (reponse.startsWith("pi")) {
    suivante();
  }
};

// je charge les png au début pour qu'ils s'affichent direct
var noms = ["cadeau", "parchemin", "teleporteur", "affiche", "dessin"];
for (var i = 0; i < noms.length; i++) {
  new Image().src = noms[i] + ".png";
}

afficher();
