// Copie le CV (cv/cv-fr.md et cv/cv-en.md) dans api/_cv.generated.ts, pour que
// l'assistant IA (api/assistant.ts) réponde à partir du même texte que le CV.
// Lancé automatiquement par `npm run build` ; à relancer après toute
// modification du CV si l'on teste en local.
import { readFileSync, writeFileSync } from 'node:fs';

const fr = readFileSync(new URL('../cv/cv-fr.md', import.meta.url), 'utf8');
const en = readFileSync(new URL('../cv/cv-en.md', import.meta.url), 'utf8');

const out = `// Fichier généré par scripts/assistant-knowledge.mjs : ne pas modifier à la main.
export const cvFr = ${JSON.stringify(fr)};
export const cvEn = ${JSON.stringify(en)};
`;
writeFileSync(new URL('../api/_cv.generated.ts', import.meta.url), out);

// Même texte pour les moteurs de recherche IA : public/llms-full.txt (voir public/llms.txt).
const full = `# Amar Dia : profil complet / full profile

> Texte du CV d'Amar Dia, développeur full stack à Montréal, en français puis en anglais. Source : https://amardia.ca

${fr.trim()}

---

${en.trim()}
`;
writeFileSync(new URL('../public/llms-full.txt', import.meta.url), full);
console.log('assistant-knowledge : api/_cv.generated.ts et public/llms-full.txt mis à jour');
