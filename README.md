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
