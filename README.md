# AlexandreRobin.fr

Portfolio éditorial en anglais : React, TypeScript, Vite et GitHub Pages. L’accueil privilégie le rôle actuel et les articles sélectionnés. Les contenus de présentation sont dans src/pages ; les publications dans src/articles. Aucune mesure d’audience n’est installée.

## Préparer une publication

Garder les brouillons et leurs médias hors de ce dépôt public. Seul un texte relu et approuvé entre dans une collection. Le build refuse une collection contenant un fichier sans statut published. Le nom du fichier est le slug : conserver son orthographe et sa casse après publication.

    ---
    status: published
    title: An article title
    excerpt: A short description.
    date: 2026-12-27
    topics: ["Building products"]
    ---
    # An article title

Les propriétés image et updated sont facultatives. Les ressources déjà approuvées peuvent aller dans public/assets. Utiliser uniquement des liens et médias publics. Les articles restent accessibles par /article/<slug>/ via de vrais liens HTML ; Insights est un index, pas un remplacement de ces URL.

Les futures études utilisent src/work et les expériences src/lab, avec le même en-tête. Créer le dossier lors de la première publication. Documenter contributions et résultats vérifiés pour Work ; pour Lab, indiquer dans le texte le stade réel, les limites et la pièce observable. Tant que la collection est vide, pas de lien, de page publique ni d’entrée de sitemap. L’archive CodePen figure uniquement au bas du Lab actif.

## Import Obsidian (Mac)

Copier les deux fichiers de obsidian/site-import dans le dossier .obsidian/plugins/site-import du coffre puis recharger Obsidian et activer le module. Depuis une note dans Posts, utiliser « Importer la note active ». Propriétés requises : status: published, path (slug), title, excerpt, published (date AAAA-MM-JJ). La commande conserve le statut publié, copie la note et ses images dans la copie locale habituelle du dépôt et ne crée aucun commit. Une note draft ou idea reste dans le coffre ; changer une note publique en brouillon ne retire pas sa version déjà publiée. Relire le diff avant commit.

## Développement et livraison

Utiliser Node 24, npm ci puis npm run dev. Redémarrer le serveur de développement après modification des métadonnées. Pour vérifier le résultat effectivement déployable : npm run lint, npm run build, npm test, npm audit puis npm run preview. Tester en accès direct, avec le bouton retour et dans les deux thèmes. Le build génère les pages HTML avec leurs métadonnées, le sitemap et le flux /feed.xml.

Ouvrir une PR vers main. Attendre la CI et l’accord d’Alexandre avant fusion : le push sur main déclenche la publication Pages.

## CV en une page

Le lien Download CV (PDF) reprend les expériences, la formation et les liens d’articles de src/pages/about.md. Le PDF est généré au démarrage de npm run dev et à chaque build. Relancer le serveur après modification pour actualiser le PDF local. Le build refuse une seconde page A4. Ne pas ajouter de CV privé dans public.
## Sélection de l’accueil

Dans Obsidian, ajouter ces propriétés facultatives puis réimporter la note publiée :

    featured: true
    featured_order: 1
    short_title: Building an HR Slack bot

Utiliser une case à cocher, un nombre entier positif et du texte, respectivement.
Les quatre premiers articles cochés sont affichés par rang croissant, puis sans rang.
À rang égal, le plus récent passe en premier. Sans titre court, le titre complet reste visible.
Décocher pour retirer un article de la sélection sans le retirer d’Insights.
Sans article coché, la section disparaît. Mettre à jour le module local avant le premier import.

