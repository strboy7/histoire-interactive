/**
 * Contient les différentes étapes de l'histoire.
 */


export const story = {
    accueil: {
        title: "SYSTEM FAILURE",
        text: "Tu arrives à l'université, {prenom}. Les lumières clignotent. Tous les écrans affichent le même message : SYSTEM FAILURE.",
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
    },

        porte: {
        title: "La porte verrouillée",
        text: "Tu t'approches de la porte. Un lecteur électronique bloque l'accès. Un voyant rouge clignote. Il semble demander une carte d'accès.",
        choices: [
            {
                text: "Forcer la porte",
                nextStep: "forcage"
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

        intrusion: {
        title: "Accès au système",
        text: "Tu tentes plusieurs commandes. Soudain, le terminal répond : ACCÈS PARTIEL AUTORISÉ. Tu découvres qu'une partie du réseau a été volontairement désactivée.",
        choices: [
            {
                text: "Identifier l'origine de la panne",
                nextStep: "origine"
            },
            {
                text: "Rétablir le réseau manuellement",
                nextStep: "reparation"
            }
        ]
    },

        fichiers: {
        title: "Les fichiers oubliés",
        text: "Tu explores les dossiers du système. Un fichier attire ton attention : incident_404.log. Il contient un message étrange : « Ne faites confiance à personne dans le bâtiment. »",
        choices: [
            {
                text: "Lire le journal complet",
                nextStep: "journal"
            },
            {
                text: "Copier le fichier sur une clé USB",
                nextStep: "copie"
            }
        ]
    },

        origine: {
        title: "L'origine de la panne",
        text: "Tu analyses les journaux du réseau. Une anomalie apparaît : la panne provient d'un serveur situé dans le sous-sol de l'université.",
        choices: [
            {
                text: "Descendre au sous-sol",
                nextStep: "sousSol"
            },
            {
                text: "Prévenir quelqu'un",
                nextStep: "alerte"
            }
        ]
    },

        reparation: {
        title: "Réparation du réseau",
        text: "Tu ouvres le panneau de contrôle du réseau. Plusieurs connexions sont désactivées. Tu peux tenter de rétablir le système, mais une erreur pourrait provoquer une panne totale.",
        choices: [
            {
                text: "Lancer la réparation",
                nextStep: "reparationReussie"
            },
            {
                text: "Abandonner et chercher de l'aide",
                nextStep: "alerte"
            }
        ]
    },

        sousSol: {
        title: "Le sous-sol",
        text: "Tu descends les escaliers. L'air devient glacial. Au bout du couloir, une porte indique : SALLE DES SERVEURS. Tu entends un bruit étrange derrière celle-ci.",
        choices: [
            {
                text: "Entrer dans la salle des serveurs",
                nextStep: "serveurs"
            },
            {
                text: "Chercher un autre accès",
                nextStep: "accesSecret"
            }
        ]
    },

        alerte: {
        title: "L'alerte",
        text: "Tu contactes le responsable informatique. Après quelques secondes, une voix répond : « Quittez immédiatement le bâtiment. Le problème est bien plus grave que prévu. »",
        choices: [
            {
                text: "Obéir et quitter le bâtiment",
                nextStep: "finFuite"
            },
            {
                text: "Ignorer l'avertissement",
                nextStep: "serveurs"
            }
        ]
    },

        serveurs: {
        title: "La salle des serveurs",
        text: "Tu entres dans la salle. Les ventilateurs tournent à plein régime. Un écran central affiche une commande inquiétante : ARRÊT DU RÉSEAU DANS 5 MINUTES.",
        choices: [
            {
                text: "Tenter d'arrêter le compte à rebours",
                nextStep: "arret"
            },
            {
                text: "Examiner le serveur principal",
                nextStep: "serveurPrincipal"
            }
        ]
    },

        arret: {
        title: "Arrêt du compte à rebours",
        text: "Tu saisis plusieurs commandes pour interrompre le processus. Le système résiste, mais tu découvres une faille qui pourrait permettre de reprendre le contrôle du réseau.",
        choices: [
            {
                text: "Exploiter la faille",
                nextStep: "finSauvetage"
            },
            {
                text: "Débrancher le serveur",
                nextStep: "finPanne"
            }
        ]
    },

        serveurPrincipal: {
        title: "Le serveur principal",
        text: "Tu examines le serveur central. Une série de fichiers révèle que la panne a été déclenchée volontairement depuis un compte administrateur.",
        choices: [
            {
                text: "Identifier le compte responsable",
                nextStep: "journal"
            },
            {
                text: "Couper l'alimentation du serveur",
                nextStep: "finPanne"
            }
        ]
    },

        journal: {
        title: "Le journal secret",
        text: "Tu ouvres le journal complet. Une série d'actions confirme qu'un administrateur a volontairement saboté le réseau. Une dernière entrée indique : « Le responsable est toujours parmi nous. »",
        choices: [
            {
                text: "Confronter le responsable",
                nextStep: "confrontation"
            },
            {
                text: "Utiliser les informations pour restaurer le réseau",
                nextStep: "finSauvetage"
            }
        ]
    },

        confrontation: {
        title: "La confrontation",
        text: "Tu retrouves une silhouette près du serveur principal. En t'approchant, tu reconnais le responsable informatique. Il affirme avoir saboté le réseau pour empêcher quelqu'un d'accéder à des données confidentielles.",
        choices: [
            {
                text: "Lui demander des explications",
                nextStep: "finVerite"
            },
            {
                text: "L'empêcher de toucher au serveur",
                nextStep: "finPanne"
            }
        ]
    },

        finFuite: {
        title: "FIN — La fuite",
        text: "Tu quittes précipitamment l'université. Derrière toi, les lumières s'éteignent une à une. Le réseau est définitivement hors service. Tu as survécu, mais tu ne connaîtras jamais toute la vérité.",
        choices: []
    },

        finSauvetage: {
        title: "FIN — Le dernier espoir",
        text: "Grâce à tes découvertes, tu parviens à reprendre le contrôle du réseau. Les écrans se rallument progressivement. Le système est sauvé, mais l'identité du saboteur reste mystérieuse.",
        choices: []
    },

        finPanne: {
        title: "FIN — L'effondrement",
        text: "Tu coupes l'alimentation du serveur. Une violente surcharge électrique plonge tout le bâtiment dans le noir. Le réseau est détruit et les données semblent perdues. Ton intervention a peut-être aggravé la situation.",
        choices: []
    },

        finVerite: {
        title: "FIN — La vérité éclate",
        text: "Le responsable t'explique que le sabotage visait à empêcher le vol des données personnelles des étudiants. Tu transmets les preuves à la direction. Le réseau pourra être restauré et le scandale sera révélé.",
        choices: []
    },

        ordinateurs: {
        title: "Les ordinateurs abandonnés",
        text: "Tu examines les postes informatiques. Sur un bureau, tu découvres une clé USB contenant des fichiers suspects. Elle pourrait révéler ce qui s'est passé.",
        choices: [
            {
                text: "Examiner les fichiers",
                nextStep: "fichiers"
            },
            {
                text: "Emporter la clé USB",
                nextStep: "copie"
            }
        ]
    },

        forcage: {
        title: "La porte forcée",
        text: "Tu prends ton élan et frappes violemment contre la porte. Après plusieurs tentatives, le verrou cède. Mais l'alarme se déclenche et résonne dans tout le bâtiment.",
        choices: [
            {
                text: "Entrer rapidement",
                nextStep: "serveurs"
            },
            {
                text: "Faire demi-tour",
                nextStep: "alerte"
            }
        ]
    },

        recherche: {
        title: "La carte d'accès",
        text: "Tu fouilles les bureaux voisins. Sous une pile de documents, tu trouves une carte magnétique portant le logo de l'université.",
        item: "carteAcces",
        choices: [
            {
                text: "Utiliser la carte sur la porte",
                nextStep: "serveurs"
            },
            {
                text: "Examiner la carte",
                nextStep: "observation"
            }
        ]
    },

        observation: {
        title: "Une présence suspecte",
        text: "Tu observes attentivement les images. La silhouette semble transporter un ordinateur portable et se dirige vers le sous-sol. Tu remarques également un badge posé près de la caméra.",
        choices: [
            {
                text: "Récupérer le badge",
                nextStep: "recherche"
            },
            {
                text: "Suivre la silhouette",
                nextStep: "sousSol"
            }
        ]
    },

        copie: {
        title: "La copie des fichiers",
        text: "Tu branches la clé USB et copies les fichiers suspects. Une fois le transfert terminé, tu découvres un dossier caché contenant des informations sur le sabotage.",
        item: "cleUSB",
        choices: [
            {
                text: "Lire les informations",
                nextStep: "journal"
            },
            {
                text: "Conserver la clé USB et descendre au sous-sol",
                nextStep: "sousSol"
            }
        ]
    },

        reparationReussie: {
        title: "Le réseau restauré",
        text: "Tu réactives les connexions une à une. Après quelques instants, les voyants passent au vert. Le réseau semble fonctionner à nouveau, mais une alerte apparaît sur le terminal.",
        choices: [
            {
                text: "Consulter l'alerte",
                nextStep: "journal"
            },
            {
                text: "Quitter la salle informatique",
                nextStep: "finSauvetage"
            }
        ]
    },

        accesSecret: {
        title: "Le passage secret",
        text: "En longeant le sous-sol, tu découvres une petite porte dissimulée derrière des armoires. Elle mène à une pièce technique contenant un ancien terminal encore actif.",
        choices: [
            {
                text: "Utiliser le terminal",
                nextStep: "terminal"
            },
            {
                text: "Rejoindre la salle des serveurs",
                nextStep: "serveurs"
            }
        ]
    },
};

