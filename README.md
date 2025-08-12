
# Nauti-Meca-Quest Backend 🚤⚙️

Backend en TypeScript pour l'application Nauti-Meca-Quest.

## 📦 Installation locale

```bash
npm install
npm run dev
```

Le serveur démarre en mode développement avec `nodemon`.

## 🚀 Déploiement sur Render

1. **Créer un dépôt GitHub** pour ce dossier `backend/` :
```bash
git init
git add .
git commit -m "Backend initial"
git branch -M main
git remote add origin https://github.com/<TON_USER>/<TON_REPO>.git
git push -u origin main
```

2. **Aller sur [Render](https://render.com)** et se connecter avec GitHub.

3. **Créer un nouveau service web** :
   - **Environment** : Node
   - **Build Command** :
     ```bash
     npm install
     ```
   - **Start Command** :
     ```bash
     npm start
     ```
   - Choisir le **Free Plan**.

4. **Lancer le déploiement** et récupérer l'URL publique, par ex. :
```
https://nauti-meca-quest-backend.onrender.com
```

5. **Configurer le frontend** pour utiliser cette URL dans les appels API.

---

## 📂 Structure des fichiers

- `index.ts` → Point d'entrée du serveur
- `routes.ts` → Routes API
- `storage.ts` → Gestion des données locales
- `shared/` → Modules partagés

## ⚙️ Scripts utiles

- `npm start` → Lance le serveur en production
- `npm run dev` → Lance le serveur en développement avec reload automatique
