# Portfolio · Malek Baouindi

Élève ingénieur Cloud / DevSecOps & IA appliquée (ESPRIT). Site personnel : profil, expériences, projets, stack et contact.

**En ligne :** https://portfolio-sigma-gray-62.vercel.app

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, lucide-react.

## Développement

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production (vérifie aussi les types)
npm run lint
```

## Structure

- `src/lib/site.ts` : coordonnées, liens, URL du site, chemin du CV, disponibilité. À modifier en premier.
- `src/components/` : une section par fichier (Hero, About, Experience, Projects, Skills, Footer).
- `src/app/opengraph-image.tsx` : image d'aperçu générée pour LinkedIn / réseaux sociaux.
- `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/icon.svg` : SEO et favicon.
- `public/CV_Malek_Baouindi.pdf` : CV téléchargeable depuis le site. Le remplacer pour le mettre à jour.

Les animations respectent le réglage système « réduire les animations ».
