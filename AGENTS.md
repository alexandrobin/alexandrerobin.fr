# Conventions du projet

- Échanger en français ; rédiger en anglais les contenus publics du site. Ne pas inventer d’expérience, de durée chez un employeur ni de réalisation.
- Conserver les contenus en Markdown versionné. Préserver les URL publiées, y compris la casse des slugs. Les liens d’articles chargent le document HTML généré pour que le navigateur et les robots lisent les mêmes métadonnées.
- Privilégier les changements simples et ciblés. Discuter du positionnement, de l’architecture et du design avant toute refonte.
- Travailler sur une branche dédiée, préserver les modifications locales et regrouper les changements en commits cohérents. Consigner les décisions durables ici ou dans le README.
- Utiliser Node 24. Vérifier avec npm ci, npm run lint, npm run build, npm test puis npm audit. Les tests inspectent le résultat du build ; tester aussi les liens, le retour et les accès directs dans un navigateur.
- Ouvrir une PR vers main et présenter les résultats de CI avant fusion. Attendre l’accord d’Alexandre pour merger, puis vérifier GitHub Pages et les URL en production.
