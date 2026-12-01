# amardia.ca — instructions pour Claude Code

Portfolio d'Amar Dia, développeur full stack à Montréal. Il s'adresse aux recruteurs.
Répondre et écrire en français ; le site est bilingue (`/` en français, `/en/` en anglais).

## Stack et structure

- Astro 7, pages statiques, hébergé sur Vercel (projet `ibnoudias-projects/amardia`, GitHub `IBNOUDIA/amardia`).
- **Tout le texte du site** est dans `src/content.ts`, français et anglais côte à côte : modifier toujours les deux langues.
- Mise en page : `src/components/Home.astro` (sections), `src/layouts/Base.astro` (balises meta, données schema.org),
  styles dans `src/styles/global.css` (variables de couleur dans `:root`).
- Assistant IA des recruteurs : bulle `src/components/Assistant.astro` + fonction Vercel `api/assistant.ts`
  (gestionnaire `POST`, modèle `gemini-3.8-flash`, variable `GEMINI_API_KEY` dans Vercel, Production et Preview).
  Il ne répond qu'à partir du site et du CV ; garder les règles du prompt système (pas d'invention, pas de salaire,
  refus des sujets hors profil).
- Formulaire de contact : Formspree.
- Le projet est en `"type": "module"` : dans `api/`, les imports relatifs doivent finir par `.js`
  (`'../src/content.js'`), sinon la fonction plante au chargement sur Vercel (« exited with code 1 »)
  alors qu'elle marche en local avec `tsx`.

## Commandes

- `npm run dev` : site local sur http://localhost:4321.
- `npm run build` : copie le CV dans `api/_cv.generated.ts` (`scripts/assistant-knowledge.mjs`), puis compile le site.
- CV : modifier `cv/cv-fr.md` et `cv/cv-en.md`, puis `node scripts/cv-pdf.mjs` (Google Chrome) pour régénérer
  `public/CV_Amar_Dia_FR.pdf` et `public/CV_Amar_Dia_EN.pdf`, et relancer `node scripts/assistant-knowledge.mjs`.
- TypeScript n'est pas installé dans ce projet : `npm run build` sert de vérification principale.

## Règles de contenu

- **Honnêteté avant tout** : n'ajouter aucune compétence, expérience, date ou chiffre qu'Amar n'a pas confirmé.
- Garder le site et le CV cohérents (mêmes chiffres, même parcours, dans les deux langues).
- Les chiffres d'ACAFIS se recalculent depuis `C:\Users\Owner\OneDrive\Documents\AcafisCanada-main` :
  tables = nombre de `create table` dans `supabase/schema.sql`, commits = `git rev-list --count main`,
  lignes = fichiers `.ts`/`.tsx` suivis par Git. « Tables de données modélisées » = tables ACAFIS + 24 modèles Netbelset.

## Vérifier l'affichage

- Les sections ont `data-reveal` (apparition au défilement) : pour une capture complète, utiliser une fenêtre très haute.
- Edge sans interface impose une largeur minimale : pour tester le mobile, afficher le site dans un `<iframe>` de 390 px.

## Méthode de travail

- Travailler sur une branche, pousser, attendre la version de test Vercel (protégée : Amar doit être connecté à Vercel
  pour l'ouvrir), puis fusionner dans `main` sur son accord.
- Messages de commit en français, terminés par la ligne `Co-Authored-By` demandée par Claude Code.
- Ne jamais committer de clé API ni `.env*`. Le dossier `linkedin/` (photo et bannière LinkedIn) reste hors de Git.

## À faire

- Remplacer la photo du portrait (`src/assets/amar-cut.webp`), lissée et recolorée, par une nouvelle photo d'Amar.
