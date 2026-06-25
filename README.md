# jewelry_test

**Sculpté par le Temps** — expérience de défilement cinématique pour une marque de joaillerie de luxe.

Page unique React + TypeScript + Vite : le défilement scrube deux vidéos d'arrière-plan tandis que le texte éditorial se dissout et que des panneaux produit glissent à l'écran.

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4 (`@tailwindcss/vite`)
- lucide-react

## Démarrage

```bash
pnpm install
pnpm dev
```

Le serveur de développement démarre sur http://localhost:5173/.

## Scripts

| Commande | Description |
|----------|-------------|
| `pnpm dev` | Serveur de développement |
| `pnpm build` | Build de production (`tsc -b && vite build`) dans `dist/` |
| `pnpm preview` | Sert le build de production en local |

## Déploiement

Optimisé pour Vercel — framework détecté : **Vite**. Commande de build : `pnpm build`, répertoire de sortie : `dist`.
