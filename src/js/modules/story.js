/**
 * Contient les différentes étapes de l'histoire.
 */


export const story = {
    accueil: {
        title: "SYSTEM FAILURE",
        text: "Tu arrives à l'université. Les lumières clignotent. Tous les écrans affichent le même message : SYSTEM FAILURE.",
        choices: [
            {
                text: "Explorer le bâtiment",
                nextStep: "couloir"
            },
            {
                text: "Se diriger vers la salle informatique",
                nextStep: "salleInfo"
            }
        ]
    },

    couloir: {
        title: "Le couloir",
        text: "Tu avances dans le couloir. Les néons grésillent. Au loin, tu aperçois une porte entrouverte et un écran de surveillance qui clignote.",
        choices: [
            {
                text: "Examiner la porte",
                nextStep: "porte"
            },
            {
                text: "Consulter l'écran de surveillance",
                nextStep: "surveillance"
            }
        ]
    },

        salleInfo: {
        title: "La salle informatique",
        text: "Tu entres dans la salle informatique. Plusieurs ordinateurs sont encore allumés. Sur l'un d'eux, un message attire ton attention : ACCÈS REFUSÉ.",
        choices: [
            {
                text: "Essayer de se connecter",
                nextStep: "terminal"
            },
            {
                text: "Examiner les ordinateurs",
                nextStep: "ordinateurs"
            }
        ]
    }

        porte: {
        title: "La porte verrouillée",
        text: "Tu t'approches de la porte. Un lecteur électronique bloque l'accès. Un voyant rouge clignote. Il semble demander une carte d'accès.",
        choices: [
            {
                text: "Forcer la porte",
                nextStep: "forçage"
            },
            {
                text: "Chercher une carte d'accès",
                nextStep: "recherche"
            }
        ]
    },

        surveillance: {
        title: "L'écran de surveillance",
        text: "L'écran affiche les différentes caméras du bâtiment. Tu remarques qu'une silhouette se déplace dans la salle des serveurs, alors que le bâtiment est censé être vide.",
        choices: [
            {
                text: "Observer la silhouette",
                nextStep: "observation"
            },
            {
                text: "Se rendre dans la salle des serveurs",
                nextStep: "serveurs"
            }
        ]
    },

        terminal: {
        title: "Le terminal",
        text: "Tu t'installes devant le terminal. Une fenêtre noire apparaît avec une commande : IDENTIFICATION REQUISE. Quelqu'un semble avoir laissé une session ouverte.",
        choices: [
            {
                text: "Tenter d'accéder au système",
                nextStep: "intrusion"
            },
            {
                text: "Rechercher des informations",
                nextStep: "fichiers"
            }
        ]
    },

    


};

