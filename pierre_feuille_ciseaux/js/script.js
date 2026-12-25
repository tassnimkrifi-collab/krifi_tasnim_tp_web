console.log("Le script est chargé");
const choixPossibles = ["pierre", "feuille", "ciseaux"];

const bat = { pierre: "ciseaux", feuille: "pierre", ciseaux: "feuille" };
const OBJECTIF = 5;

const boutons = document.querySelectorAll("[data-choix]");
const resultat = document.getElementById("resultat");
const historique = document.getElementById("historique");
const affichageJoueur = document.getElementById("score-joueur");
const affichageOrdi = document.getElementById("score-ordi");

let scoreJoueur = 0;
let scoreOrdi = 0;

function choixOrdinateur() {
  const index = Math.floor(Math.random() * choixPossibles.length); // 0, 1 ou 2
  return choixPossibles[index];
}

function annoncer(texte) {
  resultat.textContent = texte;
  
  resultat.classList.remove("anime");
  void resultat.offsetWidth;
  resultat.classList.add("anime");
}

function mettreAJourScores() {
  affichageJoueur.textContent = scoreJoueur;
  affichageOrdi.textContent = scoreOrdi;
}

function jouer(joueur) {
  const ordi = choixOrdinateur();
  let issue;

  if (joueur === ordi) {
    issue = "Égalité";
  } else if (bat[joueur] === ordi) {
    issue = "Gagné";
    scoreJoueur++;
  } else {
    issue = "Perdu";
    scoreOrdi++;
  }

  mettreAJourScores();
  const manche = `${joueur} contre ${ordi} : ${issue}`;

  const ligne = document.createElement("li");
  ligne.textContent = manche;
  historique.prepend(ligne); 

  if (scoreJoueur === OBJECTIF || scoreOrdi === OBJECTIF) {
    const gagnant = scoreJoueur === OBJECTIF ? "Tu gagnes" : "L’ordinateur gagne";
    annoncer(`${manche}. ${gagnant} la partie !`);
    boutons.forEach((bouton) => { bouton.disabled = true; });
  } else {
    annoncer(manche);
  }
}

boutons.forEach((bouton) => {
  bouton.addEventListener("click", () => jouer(bouton.dataset.choix));
});

document.getElementById("reinitialiser").addEventListener("click", () => {
  scoreJoueur = 0;
  scoreOrdi = 0;
  mettreAJourScores();
  historique.textContent = "";
  annoncer("Fais ton choix.");
  boutons.forEach((bouton) => { bouton.disabled = false; });
});