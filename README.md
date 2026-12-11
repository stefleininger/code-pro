# M-Audio Code — Reason Studio

Documentation des mappings `.remotemap` et du script `Code25.lua` pour piloter les instruments, percussions et effets du rack **Reason Studio 14** depuis un contrôleur **M-Audio Code**.

Site publié : https://stefleininger.github.io/code-pro/

## Contenu

- **Démarrage & Installation** : mise en place des fichiers de mapping dans Reason.
- **Extensions du Rack** : fiches de correspondance des contrôles (faders, encodeurs, boutons, pad XY, retour LED) pour chaque périphérique documenté : Europa, Acoustic Guitarist, Kong Drum Designer, Redrum Drum Computer, Dr. REX Loop Player, Polytone…

Les fichiers de mapping eux-mêmes (script Lua et `.remotemap`) vivent dans le dépôt [M-Audio-CODE-Pro-For-Reason-Studio](https://github.com/stefleininger/M-Audio-CODE-Pro-For-Reason-Studio).

## Développement

Site construit avec [Astro](https://astro.build) et le thème [Starlight](https://starlight.astro.build).

| Commande          | Action                                            |
| :---------------- | :------------------------------------------------ |
| `npm install`     | Installe les dépendances                          |
| `npm run dev`     | Serveur de développement sur `localhost:4321`     |
| `npm run build`   | Construit le site de production dans `./dist/`    |
| `npm run preview` | Prévisualise le build en local                    |

Un `docker-compose.yml` est fourni pour lancer le serveur de développement dans un conteneur Node 22.

## Travailler en local avec VSCode

Le serveur Docker (`starlight.maisoncarnot.fr`) n'est pas indispensable : le site se développe aussi bien en local.

1. **Installer Node.js 22 LTS** (la version est épinglée dans `.nvmrc` ; avec nvm : `nvm install` puis `nvm use`). Vérifier : `node -v` doit afficher `v22.x`.
2. **Cloner ou mettre à jour le dépôt** : `git clone https://github.com/stefleininger/code-pro.git` (ou `git pull` dans le clone existant).
3. **Ouvrir le dossier dans VSCode** et accepter les extensions recommandées (`.vscode/extensions.json` : Astro, MDX, GitHub Pull Requests, EditorConfig).
4. **Installer les dépendances** dans le terminal intégré : `npm ci`.
5. **Lancer le site** : `npm run dev` (ou la tâche « Astro: serveur de développement », Ctrl+Maj+B), puis ouvrir http://localhost:4321/code-pro/ — les modifications des fichiers MDX se rechargent en direct.
6. **Publier** : créer une branche dans le panneau Source Control, committer, pousser, puis ouvrir une pull request ; la CI vérifie le build et la fusion sur `main` déploie automatiquement sur GitHub Pages.

Le conteneur Docker reste utilisable comme prévisualisation distante : il suffit d'y faire un `git pull` pour le resynchroniser.

## Déploiement

Chaque push sur la branche `main` déclenche le workflow GitHub Actions `.github/workflows/deploy.yml`, qui construit le site et le publie sur GitHub Pages. Les pull requests sont vérifiées par `.github/workflows/ci.yml` (installation des dépendances puis build complet) avant fusion.

## Structure

```
src/
├── assets/            # Images des extensions et logos
├── content/docs/      # Pages du site (guides et fiches d'extensions)
├── styles/custom.css  # Styles personnalisés (code couleur des contrôles)
└── content.config.ts
```
