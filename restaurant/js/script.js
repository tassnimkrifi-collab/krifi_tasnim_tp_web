const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

function basculerMenu(ouvrir) {
  menu.classList.toggle("ouvert", ouvrir);
  hamburger.setAttribute("aria-expanded", String(ouvrir));
}

hamburger.addEventListener("click", () => {
  basculerMenu(!menu.classList.contains("ouvert"));
});


menu.querySelectorAll("a").forEach((lien) => {
  lien.addEventListener("click", () => basculerMenu(false));
});


const formulaire = document.getElementById("formulaire");
const message = document.getElementById("message");

function afficher(texte, succes) {
  message.textContent = texte;
  message.classList.toggle("succes", succes);
}

formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault(); 

  const nom = document.getElementById("nom").value.trim();
  const date = document.getElementById("date").value;
  const personnes = Number(document.getElementById("personnes").value);

  
  const aujourdhui = new Date().toLocaleDateString("en-CA");

  if (nom.length < 2) {
    afficher("Entrez votre nom (au moins 2 lettres).", false);
  } else if (date === "" || date < aujourdhui) {
    afficher("Choisissez une date à partir d’aujourd’hui.", false);
  } else if (!Number.isInteger(personnes) || personnes < 1 || personnes > 12) {
    afficher("Indiquez entre 1 et 12 personnes.", false);
  } else {
    afficher(`Merci ${nom}, votre demande pour ${personnes} personne(s) est notée.`, true);
    formulaire.reset();
  }
});
