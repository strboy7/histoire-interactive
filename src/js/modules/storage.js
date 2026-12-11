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