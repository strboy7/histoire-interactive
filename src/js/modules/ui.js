
/**
 * Affiche une étape de l'histoire.
 * @param {Object} step - Étape actuelle de l'histoire.
 * @param {Function} onChoice - Fonction exécutée lors d'un choix.
 * @param {Array<string>} inventory - Objets possédés par le joueur.
 */
export function displayStep(step, onChoice, inventory = []) {
    const titre = document.querySelector("#gameTitle");
    const texte = document.querySelector("#gameText");
    const choixConteneur = document.querySelector("#gameChoices");
    const inventaireConteneur = document.querySelector("#gameInventory");
    const bilan = document.querySelector("#gameSummary");

    bilan.innerHTML = "";
    document.querySelector(".home-screen").classList.add("is-playing");

    // Structure visuelle de la scène.
    document.querySelector("#game").classList.add("scene-screen");
    titre.className = "scene-title";
    texte.className = "scene-description";
    inventaireConteneur.className = "scene-inventory";
    choixConteneur.className = "scene-actions";

    titre.textContent = step.title;

    const prenom = sessionStorage.getItem("session:player");
    texte.textContent = step.text.replaceAll("{prenom}", prenom);

    const nomsObjets = {
        carteAcces: "Carte d'accès",
        cleUSB: "Clé USB"
    };

    inventaireConteneur.textContent =
        "INVENTAIRE : " +
        (inventory.length > 0
            ? inventory.map(item => nomsObjets[item] || item).join(", ")
            : "Vide");

    choixConteneur.innerHTML = "";

    step.choices.forEach((choix, index) => {
        const bouton = document.createElement("button");

        bouton.className = "choice-card";
        bouton.textContent = choix.text;
        bouton.dataset.choice = index + 1;

        bouton.addEventListener("click", function() {
            onChoice(choix.nextStep);
        });

        choixConteneur.appendChild(bouton);
    });

    if (step.choices.length === 0) {
        bilan.textContent =
            `Bravo ${prenom} ! Tu as terminé l'aventure. Nombre de choix effectués : ${JSON.parse(sessionStorage.getItem("session:runState")).choices.length}.`;
    }
}
