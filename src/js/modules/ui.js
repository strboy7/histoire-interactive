/**
 * Affiche une étape de l'histoire.
 * @param {Object} step - Étape actuelle de l'histoire.
 */
export function displayStep(step) {
    const titre = document.querySelector("#gameTitle");
    const texte = document.querySelector("#gameText");

    titre.textContent = step.title;
    texte.textContent = step.text;
}

