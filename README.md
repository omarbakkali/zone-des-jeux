<div align="center">

# 🎮 Zone de Jeux — Boutique Gaming E-Commerce

**Boutique en ligne de jeux vidéo au design immersif animé avec GSAP & Lenis : catalogue filtrable, fiches détaillées, panier latéral, codes promo, internationalisation trilingue (FR / EN / AR) et API Serverless Node.js / Redis.**

[![JavaScript](https://img.shields.io/badge/JavaScript%20ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![GSAP](https://img.shields.io/badge/GSAP%20%26%20Lenis-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](#)
[![Node.js](https://img.shields.io/badge/Node.js%20%2F%20Serverless-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](#)
[![Redis](https://img.shields.io/badge/Upstash%20Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)](#)
[![Vercel](https://img.shields.io/badge/D%C3%A9ploy%C3%A9%20sur-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://zone-de-jeux.vercel.app)

<br />

[![Voir la Boutique](https://img.shields.io/badge/%F0%9F%8E%AE%20Explorer%20Zone%20de%20Jeux%20en%20ligne-A3E635?style=for-the-badge&labelColor=090D16)](https://zone-de-jeux.vercel.app)
[![Étude de cas](https://img.shields.io/badge/%F0%9F%93%96%20%C3%89tude%20de%20cas%20Portfolio-111827?style=for-the-badge)](https://omarbk-portfolio.vercel.app/project-zonedejeux.html)

<br />

<img src="https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/1.jpg" alt="Zone de Jeux — Hero immersif" width="100%" />

</div>

---

## 📌 Présentation

**Zone de Jeux** est une application web e-commerce dédiée à l'univers du jeu vidéo. Elle combine un **frontend ultra-fluide** propulsé par **GSAP (`ScrollTrigger`, `Flip`)** et le smooth-scroll **Lenis** avec un **backend Node.js / API Serverless Vercel** qui vérifie l'intégrité des prix côté serveur, applique les codes promotionnels et enregistre les commandes dans **Redis (Upstash)** (ou en stockage local JSONL en développement).

---

## 📸 Aperçu en images

| 🔥 Sélections & Offres Limitées | 🗂️ Catalogue, Recherche & Filtres |
| :---: | :---: |
| ![Offres du moment](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/3.jpg) | ![Catalogue et filtres](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/4.jpg) |
| *Compte à rebours promotionnel et cartes à fort impact visuel* | *Filtrage instantané par genre, recherche textuelle et tri multicritère* |

| 🕹️ Fiche Détaillée d'un Jeu | 🛒 Panier Latéral & Code Promo |
| :---: | :---: |
| ![Fiche jeu Cyberpunk 2077](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/5.jpg) | ![Panier latéral](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/6.jpg) |
| *Sélection de la plateforme (PC, PS5, Xbox), médias et synopsis* | *Tiroir panier persistant, gestion des quantités et réductions* |

| ✅ Validation de Commande (Checkout) | 🌍 Version Arabe Complète (RTL) |
| :---: | :---: |
| ![Page Checkout](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/7.jpg) | ![Interface Arabe RTL](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/8.jpg) |
| *Vérification et recalcul sécurisé des montants par l'API serveur* | *Prise en charge native FR / EN / AR avec inversion RTL complète* |

---

## ✨ Fonctionnalités principales

- **Expérience visuelle gaming** : Carrousel hero interactif, transitions animées avec **GSAP** (`ScrollTrigger` & `Flip`), défilement fluide **Lenis** et typographies auto-hébergées (`Unbounded` & `Manrope`).
- **Catalogue de 13 titres phares** : Filtres dynamiques par genre (RPG, Action, Battle Royale, Shooter, Sport, Course, Aventure, Horreur), recherche en direct, tri par prix/promotion et liste de favoris.
- **Panier intelligent & Checkout** : Persistance locale (`localStorage`), choix de la plateforme par article, application de codes promo et validation côté serveur (`lib/shop.js`) empêchant toute manipulation des tarifs côté client.
- **Backend hybride (Local & Serverless)** :
  - `/api/orders` : Validation du panier, calcul officiel du total et persistance dans **Upstash Redis** (production Vercel) ou `server-data/orders.jsonl` (local).
  - `/api/contact` : Traitement des messages clients et notifications e-mail optionnelles via Resend.
  - `/api/admin` : Interface d'administration protégée par authentification pour consulter et gérer les commandes reçues.
- **Contrôle qualité automatisé** : Script `npm test` (`scripts/check-catalog.js`) garantissant la synchronisation stricte entre le catalogue frontend et le catalogue serveur.
- **Multilingue intégral** : Disponible en **Français**, **Anglais** et **Arabe (RTL)** via `locales.js`.

---

## 🚀 Installation & Lancement en local

### Prérequis
- **Node.js** `>= 18`

### Démarrage rapide
```bash
git clone https://github.com/omarbakkali/zone-des-jeux.git
cd zone-des-jeux/zone-de-jeux

# Vérifier la cohérence du catalogue client/serveur
npm test

# Démarrer le serveur local (avec mot de passe admin personnalisé)
ADMIN_PASSWORD="mon_mot_de_passe_secret" npm start
```
Ouvrez ensuite `http://127.0.0.1:3000` dans votre navigateur (et `http://127.0.0.1:3000/admin` pour l'espace d'administration).

---

## 📂 Structure du projet

```text
zone-des-jeux/
└── zone-de-jeux/
    ├── public/                     # Frontend statique (index, game, checkout, about, contact, pages légales)
    │   └── assets/                 # Styles CSS, scripts JS modulaires, GSAP/Lenis, polices WOFF2 et visuels WebP
    ├── api/                        # Endpoints Serverless Vercel (orders.js, contact.js, admin.js)
    ├── lib/                        # Logique métier partagée (recalcul sécurisé des commandes & stockage Redis/JSONL)
    ├── scripts/check-catalog.js    # Test automatisé de cohérence des prix et références
    ├── server.js                   # Serveur Node.js pour le développement local
    └── vercel.json                 # Routage API et configuration de déploiement Vercel
```

---

## 🌐 Autres Projets & Repositories

| Projet | Description courte | Liens |
| :--- | :--- | :---: |
| **[Omarbk-portfolio](https://github.com/omarbakkali/Omarbk-portfolio)** | Portfolio interactif trilingue (FR/EN/AR) avec études de cas | [🌐 Site](https://omarbk-portfolio.vercel.app) · [💻 Repo](https://github.com/omarbakkali/Omarbk-portfolio) |
| **MOREA Concierge** | Plateforme vitrine & réservation pour conciergerie premium | [🌐 Site](https://moreaconcierge.com/) · [📖 Étude](https://omarbk-portfolio.vercel.app/project-morea.html) |
| **[SyndicPro](https://github.com/omarbakkali/SyndicPro)** | Gestion complète de copropriété (Admin, Syndic, Copropriétaire) | [🌐 Démo](https://omar.gt.tc/SyndicPro/syndic-app-php5/login.php) · [💻 Repo](https://github.com/omarbakkali/SyndicPro) |
| **[TECHSOL](https://github.com/omarbakkali/TECHSOL)** | Portail web de réservation d'espaces professionnels (PHP/MySQL) | [🌐 Démo](https://omar.gt.tc/techsol_portail_reservation_v3/) · [💻 Repo](https://github.com/omarbakkali/TECHSOL) |
| **[Dar-Anfa-Palace](https://github.com/omarbakkali/Dar-Anfa-Palace)** | Site d'hôtel de luxe à Casablanca & réservation directe | [🌐 Site](https://dar-anfa-palace.vercel.app/) · [💻 Repo](https://github.com/omarbakkali/Dar-Anfa-Palace) |
| **[NETTOCAR](https://github.com/omarbakkali/NETTOCAR)** | Application desktop VB.NET de gestion de centres de lavage auto | [💻 Repo](https://github.com/omarbakkali/NETTOCAR) · [📖 Étude](https://omarbk-portfolio.vercel.app/project-nettocar.html) |

---

## 👤 Auteur

**Omar El Bakkali** — *Développeur Web & Logiciel Full-Stack*
[Portfolio](https://omarbk-portfolio.vercel.app) · [GitHub](https://github.com/omarbakkali) · [LinkedIn](https://www.linkedin.com/in/omar-bakkali/) · [bakkaliomar26@gmail.com](mailto:bakkaliomar26@gmail.com)
