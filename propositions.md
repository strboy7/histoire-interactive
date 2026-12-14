[1mdiff --git a/README.md b/README.md[m
[1mindex daafe08..4375e9b 100644[m
[1m--- a/README.md[m
[1m+++ b/README.md[m
[36m@@ -11,14 +11,15 @@[m [mSes décisions influenceront le déroulement de l'histoire et pourront conduire[m
 ## Fonctionnalités[m
 [m
 - Identification du joueur par son prénom.[m
[31m-- Personnalisation de l'histoire.[m
[32m+[m[32m- Personnalisation de l'histoire en fonction du joueur.[m
 - Histoire interactive avec plusieurs chemins possibles.[m
 - Quatre fins différentes.[m
 - Inventaire permettant de récupérer des objets.[m
[31m-- Sauvegarde automatique de la progression.[m
[31m-- Possibilité de reprendre une partie.[m
[32m+[m[32m- Sauvegarde de la progression.[m
[32m+[m[32m- Possibilité de reprendre une partie précédemment commencée.[m
 - Possibilité de commencer une nouvelle aventure.[m
[31m-- Réinitialisation de la session et suppression de la progression.[m
[32m+[m[32m- Réinitialisation de la session.[m
[32m+[m[32m- Suppression de la progression du joueur.[m
 [m
 ## Technologies utilisées[m
 [m
[36m@@ -33,20 +34,22 @@[m [mSes décisions influenceront le déroulement de l'histoire et pourront conduire[m
 [m
 ```text[m
 histoire-interactive/[m
[32m+[m[32m├── README.md[m
 ├── docs/[m
 │   └── propositions.md[m
[31m-├── src/[m
[31m-│   ├── index.html[m
[31m-│   ├── css/[m
[31m-│   │   └── style.css[m
[31m-│   └── js/[m
[31m-│       ├── main.js[m
[31m-│       └── modules/[m
[31m-│           ├── game.js[m
[31m-│           ├── storage.js[m
[31m-│           ├── story.js[m
[31m-│           └── ui.js[m
[31m-└── README.md[m
[32m+[m[32m└── src/[m
[32m+[m[32m    ├── index.html[m
[32m+[m[32m    ├── css/[m
[32m+[m[32m    │   └── style.css[m
[32m+[m[32m    ├── images/[m
[32m+[m[32m    │   └── campus-gloesener.png[m
[32m+[m[32m    └── js/[m
[32m+[m[32m        ├── main.js[m
[32m+[m[32m        └── modules/[m
[32m+[m[32m            ├── game.js[m
[32m+[m[32m            ├── storage.js[m
[32m+[m[32m            ├── story.js[m
[32m+[m[32m            └── ui.js[m
 ```[m
 [m
 ## Installation et lancement[m
[1mdiff --git a/docs/propositions.md b/docs/propositions.md[m
[1mindex 7938be7..e499b15 100644[m
[1m--- a/docs/propositions.md[m
[1m+++ b/docs/propositions.md[m
[36m@@ -6,13 +6,15 @@[m [mLe projet consiste à créer une histoire interactive dans laquelle le joueur in[m
 [m
 À travers différents choix, le joueur devra explorer le bâtiment, découvrir l'origine du problème et décider comment réagir.[m
 [m
[32m+[m[32mLes décisions prises au cours de l'aventure influenceront le déroulement de l'histoire et les différentes possibilités de conclusion.[m
[32m+[m
 ## 2. Résumé de l'histoire[m
 [m
 L'aventure commence lorsque le joueur arrive à l'université. Les lumières clignotent et tous les écrans affichent le même message : SYSTEM FAILURE.[m
 [m
 Le joueur devra explorer plusieurs endroits, notamment les couloirs, la salle informatique et la salle des serveurs.[m
 [m
[31m-Ses décisions influenceront le déroulement de l'histoire et pourront le conduire vers différentes conclusions.[m
[32m+[m[32mAu fil de son exploration, il pourra récupérer des objets et faire des choix qui influenceront la suite de son aventure.[m
 [m
 Quatre fins sont possibles :[m
 - La fuite.[m
[36m@@ -22,8 +24,18 @@[m [mQuatre fins sont possibles :[m
 [m
 ## 3. Personnalisation du joueur[m
 [m
[31m-Au début de l'aventure, le joueur doit entrer son prénom dans un formulaire.[m
[32m+[m[32mAvant de commencer l'aventure, le joueur doit entrer son prénom dans un formulaire.[m
[32m+[m
[32m+[m[32mCe prénom permet de l'identifier et est ensuite réutilisé dans les textes de l'histoire afin de rendre l'expérience plus personnelle.[m
[32m+[m
[32m+[m[32mSi le joueur possède déjà une partie enregistrée dans le navigateur, il peut choisir de reprendre sa progression ou de commencer une nouvelle aventure.[m
[32m+[m
[32m+[m[32m## 4. Gestion de la progression[m
[32m+[m
[32m+[m[32mLa progression du joueur est gérée directement dans le navigateur.[m
 [m
[31m-Ce prénom est ensuite réutilisé dans les textes de l'histoire afin de rendre l'expérience plus personnelle.[m
[32m+[m[32mDeux mécanismes de stockage sont utilisés :[m
[32m+[m[32m- `sessionStorage` conserve les informations de la partie en cours dans l'onglet du navigateur.[m
[32m+[m[32m- `localStorage` permet de conserver les joueurs enregistrés et leur progression afin de pouvoir reprendre une partie ultérieurement.[m
 [m
[31m-Le jeu permet également de sauvegarder la progression du joueur et de reprendre une partie précédemment commencée.[m
\ No newline at end of file[m
[32m+[m[32mLe joueur peut également réinitialiser sa session ou supprimer sa progression.[m
\ No newline at end of file[m
