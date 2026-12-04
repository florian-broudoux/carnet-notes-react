# Mon carnet de notes React

Carnet de notes en une page, réalisé pendant la mission « React.js, les fondamentaux » : ajouter une note (titre, contenu, catégorie), la marquer comme importante, la supprimer, compter les notes.

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée par Vite (http://localhost:5173).

## Scripts

| Commande          | Rôle                               |
| ----------------- | ---------------------------------- |
| `npm run dev`     | serveur de développement           |
| `npm run build`   | version de production dans `dist/` |
| `npm run preview` | aperçu de la version de production |
| `npm run lint`    | analyse du code avec ESLint        |
| `npm run format`  | mise en forme avec Prettier        |

## Organisation

```text
src/
├── main.jsx              point d'entrée (StrictMode, createRoot)
├── App.jsx               composant racine : l'état des notes et les fonctions qui le modifient
├── App.module.css
├── index.css             styles globaux
└── components/
    ├── Header.jsx        en-tête (titre, sous-titre)
    ├── NoteCounter.jsx   compteur de notes
    ├── NoteForm.jsx      formulaire contrôlé d'ajout
    ├── NoteList.jsx      liste des notes (ou message si le carnet est vide)
    └── NoteCard.jsx      carte d'une note
```

Chaque composant a sa feuille de style (CSS Module) à côté de lui.

## Technologies

React 19, Vite 8, CSS Modules, ESLint, Prettier. Les notes sont gardées en mémoire : elles disparaissent quand on recharge la page.
