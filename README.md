# [Alexandre Robin](https://alexandrerobin.fr)

Portfolio et articles techniques en anglais, construits avec React 19, TypeScript et Vite.

## Développement

Utiliser Node.js 24 et npm. Avec nvm, lancer `nvm use` à la racine du dépôt.

```sh
npm ci
npm run dev
```

Ouvrir l’URL affichée par Vite. Les textes de présentation se trouvent dans
`src/components/Hero.tsx`, le parcours dans `Experiences.tsx` et les liens
dans `Footer.tsx`. La page d’accueil est assemblée dans `src/App.tsx`.

## Publier un article

Créer `src/articles/mon-article.md`. Le nom du fichier détermine l’URL
`/article/mon-article/`. Garder les noms des articles existants pour conserver leurs liens.
Commencer à la première ligne avec cet en-tête, sans les délimiteurs de bloc de code.

```markdown
---
title: My article
date: 2026-01-15
excerpt: A short description for the homepage and social previews.
---

# My article

![Description](/assets/illustration.png)
```

Mettre les images dans `public/assets/`. La liste se met à jour automatiquement.
Les liens chargent la page HTML de chaque article pour conserver ses métadonnées.
Vérifier celles-ci sur la version compilée, car le serveur de développement
sert le HTML commun.

## Vérification et déploiement

```sh
npm run lint
npm run build
npm test
npm audit
npm run preview
```

Le build vérifie les types, compile le site et lance `generate-meta.js`.
Les tests lisent le résultat dans `dist/`. Vérifier aussi la navigation depuis
l’accueil, le chargement direct d’un article et le retour à l’accueil.

GitHub Actions vérifie les pull requests vers `main`. Un push sur `main`
ou un lancement manuel depuis cette branche publie `dist/` sur GitHub Pages.
Ne pas modifier `dist/` à la main. Suivre le déploiement dans l’onglet Actions.

### Importer une note Obsidian (Mac)

Le module local [site-import](./obsidian/site-import) ajoute la commande **Importer la note active**.
Pour installer ou mettre à jour le module, depuis la racine du dépôt :

```sh
plugin="$HOME/Documents/Obsidian Vault/.obsidian/plugins/site-import"
mkdir -p "$plugin"
cp obsidian/site-import/{main.js,manifest.json} "$plugin/"
```

Recharge Obsidian puis active **Importer sur alexandrerobin.fr** dans les extensions communautaires.
Ouvre une note Markdown dans Posts, puis lance la commande depuis la palette.
Exemple de propriétés :

```yaml
---
title: "Writing with Obsidian"
excerpt: "How I prepare an article for my website."
path: writing-with-obsidian
status: draft
published: 2026-12-27
topics: [Obsidian, Markdown]
image: "[[cover.png]]"
---
```

Le champ published est la date éditoriale (AAAA-MM-JJ), pas un déclencheur.
Les statuts draft et published permettent l’import ; idea est ignoré avec un message.
Les champs categories, author, created, status et url ne sont pas exportés.
Si url est renseigné, il doit correspondre au path (casse comprise).
L’image de couverture accepte une URL HTTP(S), un chemin /assets/ du site ou une image du coffre.
Les images intégrées sont copiées au besoin. Les liens ordinaires doivent déjà être des liens publics.
Relancer la commande remplace le Markdown local de même path ; édite donc la source dans Obsidian.
L’import ne crée pas de commit et ne modifie ni le statut ni l’URL de la note.
La publication reste une étape Git distincte.
