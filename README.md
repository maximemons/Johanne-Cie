# Johanne & Cie — redirection

Le site a déménagé : **https://johanne-cie.github.io/Boutique/**

Chaque ancienne page renvoie vers la même page du nouveau site, en gardant les paramètres
(`produit.html?id=…`) et l'ancre (`index.html#cat-…`). Toute autre adresse (404) renvoie vers l'accueil.
L'ancien service worker (`sw.js`) se désinstalle tout seul chez les visiteurs qui l'avaient.
