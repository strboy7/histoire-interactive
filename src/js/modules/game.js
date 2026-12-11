import { savePlayerState, saveSessionState } from "./storage.js";

/**
 * Initialise une nouvelle partie.
 * @returns {Object} État initial du joueur.
 */
export function startGame() {
    return {
        currentStep: "accueil",
        inventory: [],
        choices: [],
        isFinished: false
    };
}

/**
 * Change l'étape actuelle de l'aventure.
 * @param {Object} state - État actuel du joueur.
 * @param {string} nextStep - Identifiant de la prochaine étape.
 * @returns {Object} Nouvel état du joueur.
 */
export function goToStep(state, nextStep) {
    state.currentStep = nextStep;

    return state;
}

/**
 * Enregistre un choix effectué par le joueur.
 * @param {Object} state - État actuel du joueur.
 * @param {string} choice - Choix effectué.
 * @returns {Object} État mis à jour.
 */
export function recordChoice(state, choice) {
    state.choices.push(choice);

    return state;
}

/**
 * Ajoute un objet à l'inventaire du joueur.
 * @param {Object} state - État actuel du joueur.
 * @param {string} item - Objet à ajouter.
 * @returns {Object} État mis à jour.
 */
export function addItem(state, item) {
    state.inventory.push(item);

    return state;
}

/**
 * Vérifie si le joueur possède un objet.
 * @param {Object} state - État actuel du joueur.
 * @param {string} item - Objet recherché.
 * @returns {boolean} True si l'objet est présent.
 */
export function hasItem(state, item) {
    return state.inventory.includes(item);
}

/**
 * Termine l'aventure du joueur.
 * @param {Object} state - État actuel du joueur.
 * @returns {Object} État final du joueur.
 */
export function finishGame(state) {
    state.isFinished = true;

    return state;
}

/**
 * Restaure une partie sauvegardée.
 * @param {Object} savedState - État précédemment sauvegardé.
 * @returns {Object} État restauré.
 */
export function resumeGame(savedState) {
    return savedState;
}

/**
 * Sauvegarde la progression du joueur.
 * @param {Object} state - État actuel du joueur.
 */
export function saveGame(state) {
    const playerName = sessionStorage.getItem("session:player");

    if (!playerName) {
        return;
    }

    saveSessionState(state);
    savePlayerState(playerName, state);
}



