# CV Interactif — Aminata Touré

CV en ligne sous forme de page web, réalisé dans le cadre du module
**Développement Web** (Licence 2 Informatique — Université Iba Der Thiam de Thiès).

## Description

Ce projet présente mon parcours, ma formation, mes compétences et mes projets
sous la forme d'une page web interactive, responsive et personnalisable
(mode clair / sombre).

## Technologies utilisées

- **HTML5** — structure sémantique de la page (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3** — mise en page avec Flexbox et CSS Grid, variables CSS pour les thèmes,
  animations, media query pour le responsive
- **JavaScript (Vanilla JS)** — aucune librairie : interactivité gérée en JS natif
- **Google Fonts** — Space Grotesk, Work Sans, JetBrains Mono
- **Font Awesome** — icônes

## Fonctionnalités

- Mode sombre / clair avec sauvegarde du choix dans `localStorage`
- Menu de navigation responsive (hamburger sur mobile) avec défilement fluide
- Barres de compétences animées à l'apparition (`IntersectionObserver`)
- Formulaire de contact avec validation côté client (champs vides, format e-mail)
- Bouton « Retour en haut » apparaissant au défilement
- Mise en page entièrement responsive (testée jusqu'à 360px de large)

## Arborescence

```
mon-cv/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── photo-profil.jpg
└── README.md
```

## Comment ouvrir le projet

1. Télécharger / cloner le dossier `mon-cv`
2. Double-cliquer sur `index.html` pour l'ouvrir dans un navigateur

   — ou, dans VS Code, ouvrir le dossier puis utiliser l'extension
   _Live Server_ (clic droit sur `index.html` → _Open with Live Server_)
   pour un meilleur rendu (notamment les polices et icônes en ligne).

Aucune installation ni dépendance n'est nécessaire : le site fonctionne
uniquement avec un navigateur et une connexion internet (pour charger les
polices Google Fonts et les icônes Font Awesome via CDN).

## Auteur

**Aminata Touré** — Étudiante en Licence 2 Informatique
Université Iba Der Thiam de Thiès
