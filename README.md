# Zone de Jeux

Application web e-commerce dédiée aux jeux vidéo, avec interface dynamique, pages dédiées (accueil, fiche jeu, checkout, à propos, contact et pages légales), support multi-langue et routes API.

## Fonctionnalités principales
- **Catalogue & fiches jeux** : présentation des jeux avec visuels (covers & screenshots) et pages dédiées.
- **Parcours d'achat & contact** : pages `game.html`, `checkout.html` et `contact.html` reliées aux modules `lib/shop.js`, `lib/store.js` et `api/`.
- **Expérience visuelle** : animations et scroll fluide via GSAP (`ScrollTrigger`, `Flip`) et Lenis, avec typographies personnalisées (`Unbounded`, `Manrope`).
- **Multi-langue** : gestion des traductions via `locales.js`.
- **Déploiement** : configuration prête avec `server.js` et `vercel.json`.

## Stack technique
- **Frontend** : HTML5, CSS3, JavaScript vanilla, GSAP, Lenis
- **Backend / API** : Node.js (`server.js`, `lib/`, `api/`)
- **Déploiement** : Vercel (`vercel.json`)
