# Mon WhatsApp Bot 🤖

Un bot WhatsApp simple et modulaire construit avec `@whiskeysockets/baileys` et `Express`.

## Fonctionnalités

- 🔗 Connexion via **Pairing Code** (pas de QR code nécessaire).
- 📦 Système de commandes dynamique (ajoutez des fichiers dans `src/commands`).
- 🌐 Dashboard web pour suivre le status de connexion.
- 🚀 Prêt pour un déploiement sur Render ou Heroku.

## Installation

1. Clonez le dépôt.
2. Installez les dépendances :
   ```bash
   npm install
   ```

## Utilisation

Démarrer le bot :
```bash
npm start
```

Lors du premier démarrage, un **Pairing Code** s'affichera dans le terminal et sur le dashboard web. Saisissez-le dans WhatsApp (Appareils liés > Lier un appareil > Lier avec le numéro de téléphone).

## Commandes disponibles

Toutes les commandes commencent par `/`.

- `/help` : Affiche la liste des commandes.
- `/ping` : Vérifie si le bot répond.
- `/info` : Affiche les informations sur le bot.

## Structure du projet

- `src/index.js` : Point d'entrée.
- `src/bot.js` : Logique de connexion WhatsApp.
- `src/server.js` : Serveur Express & Dashboard.
- `src/commands/` : Dossier contenant les commandes du bot.
- `public/` : Fichiers frontend du dashboard.
