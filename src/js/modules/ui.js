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

    titre.textContent = step.title;
    const prenom = sessionStorage.getItem("session:player");
    texte.textContent = step.text.replaceAll("{prenom}", prenom);

    const nomsObjets = {
    carteAcces: "Carte d'accès",
    cleUSB: "Clé USB"
};

    inventaireConteneur.textContent = "Inventaire : " +
        (inventory.length > 0
            ? inventory.map(item => nomsObjets[item] || item).join(", ")
            : "vide");
            
        choixConteneur.innerHTML = "";

    step.choices.forEach((choix) => {
        const bouton = document.createElement("button");

        bouton.textContent = choix.text;
        bouton.addEventListener("click", function() {
            onChoice(choix.nextStep);
        });

        choixConteneur.appendChild(bouton);
    });

    if (step.choices.length === 0) {
        const prenom = sessionStorage.getItem("session:player");

        bilan.textContent = `Bravo ${prenom} ! Tu as terminé l'aventure. Nombre de choix effectués : ${JSON.parse(sessionStorage.getItem("session:runState")).choices.length}.`;
    }
}



