import { story } from "./modules/story.js";

// Vérifie les destinations de chaque choix.
Object.values(story).forEach((etape) => {
    etape.choices.forEach((choix) => {
        if (!story[choix.nextStep]) {
            console.error("Destination introuvable :", choix.nextStep);
        }
    });
});

const formulaire = document.querySelector("form");
const champPrenom = document.querySelector("#playerName");
const choixPartie = document.querySelector("#choixPartie");

formulaire.addEventListener("submit", function(event) {
    event.preventDefault();

    const prenom = champPrenom.value.trim();

    if (prenom === "") {
        alert("Veuillez entrer votre prénom.");
        return;
    }
    sessionStorage.setItem("session:player", prenom);

    sessionStorage.setItem("session:runState", JSON.stringify({
    currentStep: "accueil"
}));

    let joueurs = JSON.parse(localStorage.getItem("players:index")) || [];

if (!joueurs.includes(prenom)) {
    joueurs.push(prenom);
}

localStorage.setItem("players:index", JSON.stringify(joueurs));

    const sauvegarde = localStorage.getItem("player:" + prenom + ":state");

    const etatSauvegarde = sauvegarde ? JSON.parse(sauvegarde) : null;
    
   if (etatSauvegarde) {
      choixPartie.innerHTML = `
          <button id="reprendre">Reprendre ma partie</button>
          <button id="nouvellePartie">Nouvelle aventure</button>
      `;
   } else {
       alert("C'est ta première aventure, " + prenom + " !");
   }
    
   const boutonReprendre = document.querySelector("#reprendre");

   if (boutonReprendre) {
       boutonReprendre.addEventListener("click", function() {
              sessionStorage.setItem("session:runState", JSON.stringify(etatSauvegarde));
              
              console.log("État restauré :", etatSauvegarde);
              
              alert("Partie reprise !");
       });
   }

   const boutonNouvellePartie = document.querySelector("#nouvellePartie");
    
   if (boutonNouvellePartie) {
       boutonNouvellePartie.addEventListener("click", function() {


            const nouvelEtat = {
                currentStep: "accueil"
            };

            sessionStorage.setItem("session:runState", JSON.stringify(nouvelEtat));
           
            localStorage.setItem("player:" + prenom + ":state", JSON.stringify(nouvelEtat));
           
            alert("Nouvelle partie commencée !");

        });
    }

   console.log(etatSauvegarde);
    
    
});