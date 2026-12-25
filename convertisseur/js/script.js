
const unites = {
  longueur: { "mètre": 1, "kilomètre": 1000, "centimètre": 0.01, "mile": 1609.344 },
  masse: { "kilogramme": 1, "gramme": 0.001, "tonne": 1000, "livre": 0.45359237 },
  temperature: { "Celsius": null, "Fahrenheit": null, "Kelvin": null }
};

const formulaire = document.getElementById("formulaire");
const categorie = document.getElementById("categorie");
const valeur = document.getElementById("valeur");
const depart = document.getElementById("depart");
const arrivee = document.getElementById("arrivee");
const resultat = document.getElementById("resultat");

function remplirUnites() {
  const noms = Object.keys(unites[categorie.value]);
  [depart, arrivee].forEach((liste) => {
    liste.textContent = "";
    noms.forEach((nom) => liste.add(new Option(nom, nom)));
  });
  arrivee.value = noms[1];
}


function convertirTemperature(nombre, de, vers) {
  let celsius = nombre;
  if (de === "Fahrenheit") celsius = (nombre - 32) * 5 / 9;
  if (de === "Kelvin") celsius = nombre - 273.15;

  if (vers === "Fahrenheit") return celsius * 9 / 5 + 32;
  if (vers === "Kelvin") return celsius + 273.15;
  return celsius;
}

function afficher(texte, erreur) {
  resultat.textContent = texte;
  resultat.classList.toggle("erreur", erreur);
}

function convertir() {
  const texte = valeur.value.trim().replace(",", "."); 
  if (texte === "") {
    afficher("Entrez une valeur.", true);
    return;
  }
  const nombre = Number(texte);
  if (!Number.isFinite(nombre)) {
    afficher("Entrez un nombre, par exemple 2,5.", true);
    return;
  }

  let conversion;
  if (categorie.value === "temperature") {
    conversion = convertirTemperature(nombre, depart.value, arrivee.value);
  } else {
    const table = unites[categorie.value];
    conversion = nombre * table[depart.value] / table[arrivee.value];
  }

  const arrondi = conversion.toLocaleString("fr-FR", { maximumFractionDigits: 4 });
  afficher(`${valeur.value.trim()} ${depart.value} = ${arrondi} ${arrivee.value}`, false);
}

categorie.addEventListener("change", () => {
  remplirUnites();
  convertir();
});
[valeur, depart, arrivee].forEach((champ) => champ.addEventListener("input", convertir));

document.getElementById("inverser").addEventListener("click", () => {
  [depart.value, arrivee.value] = [arrivee.value, depart.value];
  convertir();
});


formulaire.addEventListener("submit", (evenement) => evenement.preventDefault());

remplirUnites();

