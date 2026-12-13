/**
 * Gestion des sauvegardes du joueur.
 */

/**
 * Récupère la liste des joueurs enregistrés.
 * @returns {Array} Liste des joueurs.
 */
export function getPlayers() {
    return JSON.parse(localStorage.getItem("players:index")) || [];
}

/**
 * Enregistre la liste des joueurs.
 * @param {Array} players - Liste des joueurs.
 */
export function savePlayers(players) {
    localStorage.setItem("players:index", JSON.stringify(players));
}

/**
 * Récupère la sauvegarde d'un joueur.
 * @param {string} name - Nom du joueur.
 * @returns {Object|null} État sauvegardé ou null.
 */
export function getPlayerState(name) {
    const data = localStorage.getItem("player:" + name + ":state");

    return data ? JSON.parse(data) : null;
}

/**
 * Enregistre la sauvegarde d'un joueur.
 * @param {string} name - Nom du joueur.
 * @param {Object} state - État actuel de la partie.
 */
export function savePlayerState(name, state) {
    localStorage.setItem("player:" + name + ":state", JSON.stringify(state));
}

/**
 * Supprime la sauvegarde d'un joueur.
 * @param {string} name - Nom du joueur.
 */
export function deletePlayerState(name) {
    const prefix = "player:" + name + ":";

    Object.keys(localStorage).forEach((key) => {
        if (key.startsWith(prefix)) {
            localStorage.removeItem(key);
        }
    });
}

/**
 * Réinitialise les données de la session en cours.
 */
export function resetSession() {
    sessionStorage.removeItem("session:player");
    sessionStorage.removeItem("session:runState");
}

/**
 * Récupère l'état de la partie en cours.
 * @returns {Object|null} État actuel ou null.
 */
export function getSessionState() {
    const data = sessionStorage.getItem("session:runState");

    return data ? JSON.parse(data) : null;
}

/**
 * Enregistre l'état de la partie en cours.
 * @param {Object} state - État actuel de la partie.
 */
export function saveSessionState(state) {
    sessionStorage.setItem("session:runState", JSON.stringify(state));
}