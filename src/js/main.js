import { resetSession, deletePlayerState } from "./modules/storage.js";
import { story } from "./modules/story.js";
import { displayStep } from "./modules/ui.js";
import { startGame, goToStep, recordChoice, saveGame, finishGame, addItem, hasItem } from "./modules/game.js";


let gameState = null;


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

document.querySelector("#resetControls").style.display = "none";

formulaire.addEventListener("submit", function(event) {
    event.preventDefault();

    const prenom = champPrenom.value.trim();

    if (prenom === "") {
        alert("Veuillez entrer votre prénom.");
        return;
    }
    sessionStorage.setItem("session:player", prenom);
    document.querySelector("#resetControls").style.display = "block";

    gameState = startGame();

    sessionStorage.setItem("session:runState", JSON.stringify(gameState));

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
       showStep("accueil");
   }
    
   const boutonReprendre = document.querySelector("#reprendre");

   if (boutonReprendre) {
    boutonReprendre.addEventListener("click", function() {

        gameState = etatSauvegarde;

        sessionStorage.setItem("session:runState", JSON.stringify(gameState));

        showStep(gameState.currentStep);

    alert("Partie reprise !");

    });
   }

   const boutonNouvellePartie = document.querySelector("#nouvellePartie");
    
   if (boutonNouvellePartie) {
       boutonNouvellePartie.addEventListener("click", function() {


            gameState = startGame();

            sessionStorage.setItem("session:runState", JSON.stringify(gameState));

            saveGame(gameState);
           
            alert("Nouvelle partie commencée !");

            showStep("accueil");

        });
    }

   console.log(etatSauvegarde);
    
    
});

/**
 * Affiche une étape de l'aventure.
 * @param {string} stepId - Identifiant de l'étape à afficher.
 */

function showStep(stepId) {
    gameState = goToStep(gameState, stepId);

    if (stepId.startsWith("fin")) {
        gameState = finishGame(gameState);
            }

    const etape = story[stepId];

    // Récupère l'objet si la scène en contient un.
    if (etape.item && !hasItem(gameState, etape.item)) {
        addItem(gameState, etape.item);
    }

    saveGame(gameState);

    displayStep(etape, function(nextStep) {
        recordChoice(gameState, nextStep);
        showStep(nextStep);
    }, gameState.inventory);
}

document.querySelector("#resetSession").addEventListener("click", function() {
    resetSession();
    location.reload();
});

document.querySelector("#resetProgress").addEventListener("click", function() {
    const prenom = sessionStorage.getItem("session:player");

    if (!prenom) {
        alert("Aucun joueur connecté.");
        return;
    }

    deletePlayerState(prenom);
    sessionStorage.removeItem("session:runState");

    alert("Ta progression a été effacée !");
    location.reload();
});