const formulaire = document.getElementById("formulaire");
const saisie = document.getElementById("saisie");
const liste = document.getElementById("liste");
const compteur = document.getElementById("compteur");
const boutonsFiltre = document.querySelectorAll("[data-filtre]");

// Charger les tâches enregistrées (tableau vide la première fois)
let taches = JSON.parse(localStorage.getItem("taches")) || [];
let filtre = "toutes";

function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

function creerBouton(texte, action) {
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = texte;
  bouton.addEventListener("click", action);
  return bouton;
}

function afficher() {
  liste.textContent = ""; // vider avant de redessiner

  taches.forEach((tache) => {
    if (filtre === "actives" && tache.faite) return;
    if (filtre === "terminees" && !tache.faite) return;

    const element = document.createElement("li");
    element.classList.toggle("terminee", tache.faite);

    const caseCocher = document.createElement("input");
    caseCocher.type = "checkbox";
    caseCocher.checked = tache.faite;
    caseCocher.setAttribute("aria-label", "Terminer : " + tache.texte);
    caseCocher.addEventListener("change", () => {
      tache.faite = caseCocher.checked;
      mettreAJour();
    });

    const texte = document.createElement("span");
    texte.textContent = tache.texte;

    const modifier = creerBouton("Modifier", () => {
      const nouveau = prompt("Modifier la tâche :", tache.texte);
      if (nouveau !== null && nouveau.trim() !== "") {
        tache.texte = nouveau.trim();
        mettreAJour();
      }
    });

    const supprimer = creerBouton("Supprimer", () => {
      taches = taches.filter((autre) => autre !== tache);
      mettreAJour();
    });

    element.append(caseCocher, texte, modifier, supprimer);
    liste.append(element);
  });

  const restantes = taches.filter((tache) => !tache.faite).length;
  compteur.textContent = `Tâches restantes : ${restantes}`;
}

function mettreAJour() {
  sauvegarder();
  afficher();
}

// La touche Entrée et le bouton déclenchent tous les deux "submit"
formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault();
  const texte = saisie.value.trim();
  if (texte === "") return; // refuser une tâche vide
  taches.push({ texte: texte, faite: false });
  saisie.value = "";
  mettreAJour();
});

boutonsFiltre.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    filtre = bouton.dataset.filtre;
    boutonsFiltre.forEach((autre) => autre.classList.toggle("actif", autre === bouton));
    afficher();
  });
});

afficher();