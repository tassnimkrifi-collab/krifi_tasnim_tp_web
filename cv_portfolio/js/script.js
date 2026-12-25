const boutonTheme = document.getElementById("theme");
function appliquerTheme(sombre) {
  document.body.classList.toggle("sombre", sombre);
  boutonTheme.textContent = sombre ? "Mode clair" : "Mode sombre";
}

appliquerTheme(localStorage.getItem("theme") === "sombre");

boutonTheme.addEventListener("click", () => {
  const sombre = !document.body.classList.contains("sombre");
  localStorage.setItem("theme", sombre ? "sombre" : "clair");
  appliquerTheme(sombre);
});

const boutonHaut = document.getElementById("haut");
window.addEventListener("scroll", () => {
  boutonHaut.hidden = window.scrollY < 300;
});
boutonHaut.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));


const formulaire = document.getElementById("formulaire");
const retour = document.getElementById("retour");

formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault();
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const texte = document.getElementById("texte").value.trim();

  if (nom === "") {
    retour.textContent = "Entrez votre nom.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    retour.textContent = "Entrez une adresse e-mail valide.";
  } else if (texte.length < 10) {
    retour.textContent = "Le message doit contenir au moins 10 caractères.";
  } else {
    retour.textContent = `Merci ${nom}, le formulaire est valide.`;
    formulaire.reset();
  }
});
