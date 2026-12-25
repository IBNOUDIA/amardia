// Études de cas : une page par projet (/projets/<slug>/ et /en/projects/<slug>/).
// Les textes viennent de content.ts (mêmes données que la page d'accueil) ;
// ce fichier ne fait que les rassembler projet par projet.
import type { ImageMetadata } from 'astro';
import { content, links } from './content';
import acafisShot from './assets/acafis-mentor.webp';
import netbelsetShot from './assets/netbelset.webp';
import coopShot from './assets/coop-acafis.webp';
import sahamaShot from './assets/sahama.webp';
import emaaShot from './assets/emaa.webp';

export type Lang = 'fr' | 'en';
export const SLUGS = ['acafis', 'netbelset', 'coop-acafis', 'sahama-services', 'emaaschool'] as const;
export type Slug = (typeof SLUGS)[number];

export interface CaseStudy {
  slug: Slug;
  name: string;
  tag: string;
  tagline: string;
  /** Titre court pour l'onglet et Google, si le slogan est trop long. */
  seoTitle?: string;
  summary: string;
  role: string;
  image: ImageMetadata;
  alt: string;
  domain: string;
  site: string;
  code?: string;
  facts?: [string, string][];
  decisions?: [string, string][];
  highlights?: string[];
  stack: string[];
}

export const caseUrl = (lang: Lang, slug: Slug) => (lang === 'fr' ? `/projets/${slug}/` : `/en/projects/${slug}/`);

const roles: Record<Slug, Record<Lang, string>> = {
  acafis: {
    fr: "Cofondateur de l'association, puis concepteur et développeur de toute la plateforme : analyse avec le Bureau, modélisation, développement, tests et mise en ligne.",
    en: 'Co-founder of the association, then designer and developer of the whole platform: analysis with the board, data modeling, development, testing and launch.',
  },
  netbelset: {
    fr: "Fondateur de l'entreprise et développeur de la plateforme : analyse, modélisation, développement et mise en ligne.",
    en: 'Founder of the business and developer of the platform: analysis, data modeling, development and launch.',
  },
  'coop-acafis': {
    fr: "Stagiaire développeur web, stage de fin d'AEC à ACAFIS : remise à niveau, sécurisation, performance, conformité et référencement du site.",
    en: 'Web developer intern, final AEC internship at ACAFIS: upgrade, security, performance, compliance and search visibility of the site.',
  },
  'sahama-services': {
    fr: 'Via Netbelset, mon entreprise, à distance : analyse du besoin avec le client, développement, mise en ligne et remise avec formation.',
    en: 'Through Netbelset, my own business, working remotely: requirements analysis with the client, development, launch and handover with training.',
  },
  emaaschool: {
    fr: "Via Netbelset, mon entreprise, à distance : audit, refonte complète, espace administration, vidéo de présentation et support technique de l'école.",
    en: "Through Netbelset, my own business, working remotely: audit, full redesign, admin area, presentation video and the school's technical support.",
  },
};

export function getCases(lang: Lang): CaseStudy[] {
  const p = content[lang].projects;
  const [sahama, emaa] = p.clients.items;
  return [
    {
      slug: 'acafis', name: p.acafis.name, tag: p.featured, tagline: p.acafis.tagline, summary: p.acafis.summary,
      role: roles.acafis[lang], image: acafisShot, alt: p.acafis.alt, domain: 'acafis.ca', site: links.acafis, code: links.acafisCode,
      facts: p.acafis.facts as [string, string][], decisions: p.acafis.decisions as [string, string][], stack: p.acafis.stack,
    },
    {
      slug: 'netbelset', name: p.netbelset.name, tag: p.netbelset.status, tagline: p.netbelset.tagline, summary: p.netbelset.summary,
      role: roles.netbelset[lang], image: netbelsetShot, alt: p.netbelset.alt, domain: 'netbelset.ca', site: links.netbelset,
      highlights: p.netbelset.highlights, stack: p.netbelset.stack,
    },
    {
      slug: 'coop-acafis', name: p.coop.name, tag: p.coop.status, tagline: p.coop.tagline, summary: p.coop.summary,
      role: roles['coop-acafis'][lang], image: coopShot, alt: p.coop.alt, domain: 'coop-acafis.com', site: links.coop,
      facts: p.coop.facts as [string, string][], highlights: p.coop.highlights, stack: p.coop.stack,
    },
    {
      slug: 'sahama-services', name: sahama.name, tag: sahama.where, tagline: sahama.tagline, seoTitle: sahama.seoTitle, summary: sahama.summary ?? p.clients.intro,
      role: roles['sahama-services'][lang], image: sahamaShot, alt: sahama.alt, domain: sahama.domain, site: links.sahama, code: links.sahamaCode,
      highlights: sahama.highlights, stack: sahama.stack,
    },
    {
      slug: 'emaaschool', name: emaa.name, tag: emaa.where, tagline: emaa.tagline, seoTitle: emaa.seoTitle, summary: emaa.summary ?? p.clients.intro,
      role: roles.emaaschool[lang], image: emaaShot, alt: emaa.alt, domain: emaa.domain, site: links.emaa,
      highlights: emaa.highlights, stack: emaa.stack,
    },
  ];
}
