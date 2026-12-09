/* Données des jeux : modifiez ici pour ajouter / changer un jeu */
const GAMES = [
  {
    id: "hogwarts", title: "Hogwarts Legacy", cat: "RPG", genre: "RPG / Aventure",
    price: 69.99, mode: "Solo", release: "10 février 2024",
    platforms: ["PC", "PS5", "Xbox Series", "Switch"],
    tagline: "Votre aventure magique commence à Poudlard.",
    desc: "Plongez dans un monde magique ouvert inspiré de l'univers de Harry Potter. Incarnez un élève de Poudlard au XIXe siècle, maîtrisez des sorts, fabriquez des potions et explorez des lieux mystérieux tout en forgeant votre propre destin."
  },
  {
    id: "zombie", title: "Zombie Invasion", cat: "Action", genre: "Action / Survie",
    price: 24.99, oldPrice: 29.99, mode: "Solo & coopération en ligne", release: "14 avril 2025",
    platforms: ["PC", "PS5", "Xbox"],
    tagline: "Luttez pour survivre à l'invasion !",
    desc: "Explorez des villes dévastées, récupérez des ressources et affrontez des hordes de zombies dans des missions à haut risque. Coopérez avec vos amis pour construire des défenses, sauver des survivants et découvrir le mystère derrière l'épidémie."
  },
  {
    id: "fortnite", title: "Fortnite", cat: "Battle Royale", genre: "Battle Royale / Construction",
    price: 9.99, priceNote: "Pack de démarrage", mode: "Multijoueur en ligne", release: "21 juillet 2024 (Chapitre 5)",
    platforms: ["PC", "PS5", "Xbox", "Switch", "Mobile"],
    tagline: "Battez-vous jusqu'à la victoire dans un monde coloré et dynamique.",
    desc: "Fortnite est gratuit à jouer, mais propose des contenus payants optionnels comme le Battle Pass, des skins et des packs de démarrage. Ce pack contient des V-Bucks, un skin exclusif et des accessoires."
  },
  {
    id: "cod", title: "Call of Duty: Modern Warfare", cat: "Shooter", genre: "FPS / Action",
    price: 69.99, mode: "Campagne solo, multijoueur en ligne", release: "10 novembre 2024",
    platforms: ["PC", "PS5", "Xbox Series"],
    tagline: "Plongez au cœur de l'action militaire moderne.",
    desc: "Incarnez des soldats d'élite dans des missions intenses à travers le monde. Ce nouvel opus offre une expérience cinématographique réaliste, avec des mécaniques de jeu affinées, des graphismes de nouvelle génération et un mode multijoueur ultra compétitif."
  },
  {
    id: "pubg", title: "PUBG: Battlegrounds", cat: "Battle Royale", genre: "Battle Royale / Tir",
    price: 19.99, mode: "Multijoueur en ligne", release: "23 mars 2024",
    platforms: ["PC", "PS5", "Xbox", "Mobile"],
    tagline: "Survivez jusqu'au dernier dans le champ de bataille ultime.",
    desc: "Parachutez-vous sur une île isolée, récupérez des armes et affrontez jusqu'à 99 autres joueurs dans un combat intense pour survivre. PUBG offre une expérience stratégique et nerveuse, avec des mises à jour régulières et de nouvelles cartes à explorer."
  },
  {
    id: "gta5", title: "Grand Theft Auto V", cat: "Action", genre: "Action / Aventure",
    price: 29.99, oldPrice: 49.99, mode: "Solo, multijoueur en ligne (GTA Online)", release: "17 septembre 2024 (remastérisé)",
    platforms: ["PC", "PS5", "Xbox Series"],
    tagline: "Liberté, chaos et aventures à Los Santos.",
    desc: "Explorez la ville tentaculaire de Los Santos avec trois protagonistes uniques dans une histoire palpitante mêlant criminalité, trahison et liberté totale. Profitez aussi de GTA Online pour des missions, des braquages et des modes multijoueurs variés."
  },
  {
    id: "fifa24", title: "FIFA 24", cat: "Sport", genre: "Sport / Football",
    price: 79.99, mode: "Solo, multijoueur local et en ligne", release: "29 septembre 2024",
    platforms: ["PC", "PS5", "Xbox Series"],
    tagline: "Vivez le football nouvelle génération !",
    desc: "FIFA 24 offre une expérience de football plus réaliste que jamais, avec un moteur graphique amélioré, une physique de balle optimisée et des modes de jeu enrichis. Créez votre équipe de rêve dans Ultimate Team ou vivez une carrière de joueur ou d'entraîneur immersive."
  },
  {
    id: "forza", title: "Forza Horizon 5", cat: "Course", genre: "Course / Simulation",
    price: 59.99, mode: "Solo, multijoueur en ligne", release: "9 novembre 2024",
    platforms: ["PC", "Xbox Series X/S", "Xbox One"],
    tagline: "Vivez l'expérience de la course ultime au Mexique.",
    desc: "Explorez les routes dynamiques du Mexique dans un monde ouvert magnifique. Personnalisez vos voitures, participez à des courses spectaculaires et profitez d'une immersion visuelle impressionnante et d'une variété incroyable d'événements."
  },
  {
    id: "course", title: "Course Extrême", cat: "Course", genre: "Course futuriste",
    price: 19.99, mode: "Solo & multijoueur en ligne", release: "22 mars 2025",
    platforms: ["PC", "PS5", "Xbox"],
    tagline: "Vitesse, drift, adrénaline !",
    desc: "Pilotez des bolides antigravité sur des circuits suspendus à travers des mégapoles néon ! Maîtrisez le boost, esquivez les pièges et dominez vos adversaires dans des tournois palpitants."
  }
  ,{
    id: "elden", title: "Elden Ring", cat: "RPG", genre: "Action RPG / Dark Fantasy",
    price: 59.99, oldPrice: 69.99, mode: "Solo & coopération en ligne", release: "25 février 2022",
    platforms: ["PC", "PS5", "Xbox Series"],
    tagline: "Deviens le Seigneur d'Elden dans un monde oublié.",
    desc: "Explorez un vaste monde de dark fantasy, découvrez des royaumes mystérieux et affrontez des adversaires redoutables dans une aventure exigeante où chaque découverte compte."
  },
  {
    id: "rdr2", title: "Red Dead Redemption 2", cat: "Aventure", genre: "Action / Aventure / Western",
    price: 49.99, oldPrice: 59.99, mode: "Solo & Red Dead Online", release: "26 octobre 2018",
    platforms: ["PC", "PS4", "Xbox One"],
    tagline: "Une épopée sauvage au cœur de l'Ouest américain.",
    desc: "Parcourez un immense monde ouvert, suivez une histoire de hors-la-loi et découvrez des paysages spectaculaires dans une aventure western riche en détails."
  },
  {
    id: "cyberpunk", title: "Cyberpunk 2077", cat: "Action", genre: "RPG / Science-fiction",
    price: 39.99, oldPrice: 59.99, mode: "Solo", release: "10 décembre 2020",
    platforms: ["PC", "PS5", "Xbox Series"],
    tagline: "Bienvenue à Night City, la ville du futur.",
    desc: "Incarnez V dans une mégalopole futuriste où technologie, choix personnels et ambitions dangereuses façonnent votre histoire."
  },
  {
    id: "horror", title: "Resident Evil: Biohazard", cat: "Horreur", genre: "Survival Horror",
    price: 29.99, oldPrice: 39.99, mode: "Solo", release: "24 janvier 2017",
    platforms: ["PC", "PS5", "Xbox"],
    tagline: "Survis à une nuit que tu n'oublieras jamais.",
    desc: "Explorez un manoir inquiétant, résolvez des énigmes et tentez de survivre dans une expérience d'horreur et de tension permanente."
  }
];

const fmt = n => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
const discount = g => g.oldPrice ? Math.round((1 - g.price / g.oldPrice) * 100) : 0;
const cover = g => `assets/img/games/${g.id}-cover.webp`;
const shot = g => `assets/img/games/${g.id}-shot.webp`;

/* ---------- Enrichissements automatiques (ne pas modifier) ---------- */
const ACCENTS = { hogwarts:"#3de0a5", zombie:"#ff7a3d", fortnite:"#7c5cff", cod:"#b7c74a", pubg:"#ffb23d", gta5:"#ffcf3d", fifa24:"#4da3ff", forza:"#ffd23d", course:"#ff4d6d", elden:"#f5b83d", rdr2:"#ff8a3d", cyberpunk:"#ff3dc8", horror:"#c23d3d" };
GAMES.forEach(g => {
  g.year = +(g.release.match(/\d{4}/) || [0])[0];
  g.isNew = g.year >= 2025;
  g.accent = ACCENTS[g.id] || "#a6ff1f";
});
const CATEGORIES = ["Tous", ...new Set(GAMES.map(g => g.cat))];
const byId = id => GAMES.find(g => g.id === id);
