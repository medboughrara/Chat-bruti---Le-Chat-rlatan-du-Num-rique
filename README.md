# 🐱 Chat'bruti - Le Chat-rlatan du Numérique

**Chat'bruti** est un chatbot humoristique et délibérément inutile créé pour le défi **Viveris** de la **Nuit de l'Info**. 

Rencontrez **Aristochat-te**, un philosophe de canapé arrogant qui refuse systématiquement de répondre directement à vos questions, préférant faire des digressions philosophiques absurdes ou parler de chaussettes.

![Chat'bruti Preview](https://img.shields.io/badge/Status-Philosophant-purple?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## ✨ Caractéristiques

- 🎨 **Interface Premium** : Design glassmorphism avec animations fluides et mode sombre
- 🧠 **Intelligence... Discutable** : Système de réponses basé sur des règles pour des résultats hilarants et imprévisibles
- 🐱 **Personnalité Unique** : Aristochat-te, un chat philosophe obsédé par les chaussettes
- ⚡ **Léger & Rapide** : Aucun modèle AI lourd, réponses instantanées
- 📦 **100% Portable** : Fonctionne directement après clonage, pas de dépendances externes

---

## 🚀 Installation Rapide

### Prérequis
- [Node.js](https://nodejs.org/) (version 16 ou supérieure)
- npm (inclus avec Node.js)

### Étapes

1. **Clonez le dépôt**
   ```bash
   git clone https://github.com/medboughrara/Chat-bruti---Le-Chat-rlatan-du-Num-rique.git
   cd Chat-bruti---Le-Chat-rlatan-du-Num-rique
   ```

2. **Installez les dépendances**
   ```bash
   npm install
   ```

3. **Lancez l'application**
   ```bash
   npm run dev
   ```

4. **Ouvrez votre navigateur**
   
   Rendez-vous sur [http://localhost:5173](http://localhost:5173)

---

## 🎮 Utilisation

1. Ouvrez l'application dans votre navigateur
2. Tapez une question dans le champ de saisie
3. Appuyez sur **Envoyer** ou sur **Entrée**
4. Profitez des réponses absurdes d'Aristochat-te !

### Exemples de questions

- *"Quel est ton nom ?"* → **"Mon nom est imprononçable dans votre langue primitive."**
- *"Quelle est la météo ?"* → **"Il pleut des cordes, mais avez-vous pensé aux sentiments des gouttes d'eau ?"**
- *"Aide-moi !"* → **"L'aide est une illusion. Débrouillez-vous."**

---

## 🛠️ Technologies Utilisées

- **Frontend** : React 18 + Vite
- **Styling** : CSS Vanilla (Variables CSS, Flexbox, Animations)
- **Logique** : Système de réponses basé sur la détection de mots-clés
- **Build** : Vite (Bundler ultra-rapide)

---

## 📂 Structure du Projet

```
chat-bruti/
├── src/
│   ├── components/
│   │   ├── ChatInterface.jsx      # Interface principale du chat
│   │   ├── ChatInterface.css      # Styles glassmorphism
│   │   ├── MessageBubble.jsx      # Bulles de messages
│   │   └── MessageBubble.css      # Animations des bulles
│   ├── logic/
│   │   └── aristochat.js          # Logique des réponses d'Aristochat-te
│   ├── assets/
│   │   └── avatar.png             # Avatar d'Aristochat-te
│   ├── App.jsx                    # Composant racine
│   ├── App.css                    # Fond animé
│   ├── index.css                  # Variables CSS globales
│   └── main.jsx                   # Point d'entrée React
├── public/                        # Assets statiques
├── run_chat_bruti.bat            # Lanceur Windows (optionnel)
├── package.json                   # Dépendances npm
└── vite.config.js                 # Configuration Vite
```

---

## 🎨 Design Philosophy

L'interface utilise un design **premium** inspiré du glassmorphism :
- Arrière-plan sombre avec gradients animés
- Panneaux semi-transparents avec flou d'arrière-plan
- Animations fluides (pop-in des messages, indicateur de frappe)
- Palette de couleurs vibrante (violet `#8b5cf6` et rose `#ec4899`)

---

## 🤖 Comment ça marche ?

Aristochat-te utilise un **système de réponses basé sur des règles** :

1. **Détection de mots-clés** : Analyse du message pour détecter des mots comme "météo", "nom", "aide", etc.
2. **Sélection aléatoire** : Choix d'une réponse absurde parmi une liste prédéfinie
3. **Fallback** : Si aucun mot-clé n'est détecté, réponse philosophique générique

Exemple de code (simplifié) :
```javascript
const RESPONSES = {
  weather: [
    "La météo ? Une construction sociale pour vendre des parapluies.",
    "Regardez par la fenêtre, je ne suis pas Météo France."
  ],
  // ...
};

export const getResponse = (input) => {
  // Logique de sélection
  return randomResponse;
};
```

---

## 🚢 Déploiement

### Déploiement sur Netlify/Vercel

1. **Build de production**
   ```bash
   npm run build
   ```

2. **Déployez le dossier `dist/`** sur votre plateforme préférée

### Lien de démo
👉 [Voir le projet sur GitHub](https://github.com/medboughrara/Chat-bruti---Le-Chat-rlatan-du-Num-rique)

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Forkez le projet
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/NouvelleFonctionnalite`)
3. Committez vos changements (`git commit -m 'Ajout d'une nouvelle fonctionnalité'`)
4. Pushez vers la branche (`git push origin feature/NouvelleFonctionnalite`)
5. Ouvrez une Pull Request

---

## 📜 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 🙏 Remerciements

- **Nuit de l'Info** pour le défi original
- **Viveris** pour l'inspiration du concept "Chat-rlatan"
- Tous les contributeurs qui ont aidé à rendre Aristochat-te plus... inutile

---

## 📧 Contact

Créé par **Mohamed Boughrara** - [@medboughrara](https://github.com/medboughrara)

Lien du projet : [https://github.com/medboughrara/Chat-bruti---Le-Chat-rlatan-du-Num-rique](https://github.com/medboughrara/Chat-bruti---Le-Chat-rlatan-du-Num-rique)

---

<div align="center">
  
**Fait avec ❤️ et beaucoup de café** ☕
  
*"Ne cherchez pas de réponses utiles ici, vous n'en trouverez pas."* - Aristochat-te

</div>
