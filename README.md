# meteo-express

Petite API météo en Node.js avec Express. Elle cherche une ville et renvoie la température et le vent du moment grâce à l'API gratuite [Open-Meteo](https://open-meteo.com) (sans clé). Une page simple permet de tester dans le navigateur.

## Fonctionnalités

- `GET /api/meteo?ville=Paris` : météo actuelle d'une ville
- Erreurs claires : 400 sans ville, 404 si la ville n'existe pas, 502 si le service météo ne répond pas
- Page HTML pour essayer l'API
- Tests automatisés (le réseau est simulé, ils tournent hors ligne)

## Technologies

- Node.js 18 ou plus
- Express 4
- Open-Meteo (géocodage et prévisions)
- Test runner intégré à Node (`node --test`)

## Lancer le projet

```bash
npm install
npm start
```

Puis ouvrir http://localhost:3000.

Exemple de réponse :

```json
{"ville":"Paris","pays":"France","temperature":11.8,"vent":12.4,"heure":"2026-12-09T15:45"}
```

## Lancer les tests

```bash
npm test
```
