# SYSTEM FAILURE — Le dernier réseau

## 1. Présentation du projet

Le projet consiste à créer une histoire interactive dans laquelle le joueur incarne un étudiant confronté à une panne mystérieuse du réseau informatique de son université.

À travers différents choix, le joueur devra explorer le bâtiment, découvrir l'origine du problème et décider comment réagir.

Les décisions prises au cours de l'aventure influenceront le déroulement de l'histoire et les différentes possibilités de conclusion.

## 2. Résumé de l'histoire

L'aventure commence lorsque le joueur arrive à l'université. Les lumières clignotent et tous les écrans affichent le même message : SYSTEM FAILURE.

Le joueur devra explorer plusieurs endroits, notamment les couloirs, la salle informatique et la salle des serveurs.

Au fil de son exploration, il pourra récupérer des objets et faire des choix qui influenceront la suite de son aventure.

Quatre fins sont possibles :
- La fuite.
- L'effondrement.
- Le dernier espoir.
- La vérité éclate.

## 3. Personnalisation du joueur

Avant de commencer l'aventure, le joueur doit entrer son prénom dans un formulaire.

Ce prénom permet de l'identifier et est ensuite réutilisé dans les textes de l'histoire afin de rendre l'expérience plus personnelle.

Si le joueur possède déjà une partie enregistrée dans le navigateur, il peut choisir de reprendre sa progression ou de commencer une nouvelle aventure.

## 4. Gestion de la progression

La progression du joueur est gérée directement dans le navigateur.

Deux mécanismes de stockage sont utilisés :
- `sessionStorage` conserve les informations de la partie en cours dans l'onglet du navigateur.
- `localStorage` permet de conserver les joueurs enregistrés et leur progression afin de pouvoir reprendre une partie ultérieurement.

Le joueur peut également réinitialiser sa session ou supprimer sa progression.