const SITE_ORIGIN = 'https://www.asteriondb.com';
const DEFAULT_IMAGE = `${SITE_ORIGIN}/horizontalLogoTransparentBack.png`;

export interface SeoMeta {
  title: string;
  description: string;
  image?: string;
}

const routes: Array<{ pattern: RegExp; meta: SeoMeta }> = [
  {
    pattern: /^\/$/,
    meta: {
      title: 'AsterionDB - Revolutionary Zero-Trust Database Platform',
      description:
        'AsterionDB delivers enterprise-grade security through the convergence of computing and storage. Zero-Trust architecture for healthcare, government, finance, and legal.',
    },
  },
  {
    pattern: /^\/platform\/?$/,
    meta: {
      title: 'The AsterionDB Platform - Converged Computing and Storage',
      description:
        'Explore the AsterionDB converged computing platform: unified data, compute, and security in a single Zero-Trust foundation for regulated industries.',
    },
  },
  {
    pattern: /^\/solutions\/?$/,
    meta: {
      title: 'Solutions - AsterionDB for Healthcare, Government, Finance, Legal',
      description:
        'Purpose-built AsterionDB solutions for healthcare, government, financial services, and legal - each solving the data-security problems specific to that industry.',
    },
  },
  {
    pattern: /^\/security\/?$/,
    meta: {
      title: 'Security - Zero-Trust Architecture from AsterionDB',
      description:
        'How AsterionDB eliminates entire classes of breach with a Zero-Trust database architecture, obscured filenames, and quantum-ready cryptography.',
    },
  },
  {
    pattern: /^\/pricing\/?$/,
    meta: {
      title: 'Pricing - AsterionDB Digital Bunker',
      description:
        'Transparent pricing for the AsterionDB Digital Bunker. Choose the deployment and support tier that fits your organization.',
    },
  },
  {
    pattern: /^\/resources\/?$/,
    meta: {
      title: 'Resources - White Papers, Briefs, and Guides from AsterionDB',
      description:
        'Download AsterionDB white papers, technical briefs, and reference guides on Zero-Trust data security, post-quantum readiness, and modern data architecture.',
    },
  },
  {
    pattern: /^\/videos\/?$/,
    meta: {
      title: 'Product Videos - See AsterionDB in Action',
      description:
        'Watch AsterionDB product demos and explainer videos covering the platform, security model, and real-world deployments.',
    },
  },
  {
    pattern: /^\/trace\/?$/,
    meta: {
      title: 'Trace - Data Provenance and Lineage from AsterionDB',
      description:
        'Trace gives every piece of data a verifiable history: who touched it, when, and how. Built into the AsterionDB Digital Bunker.',
    },
  },
  {
    pattern: /^\/about\/?$/,
    meta: {
      title: 'About AsterionDB - Our Mission and Team',
      description:
        'Meet the team behind AsterionDB and learn why we set out to solve enterprise data security at the database layer.',
    },
  },
  {
    pattern: /^\/contact\/?$/,
    meta: {
      title: 'Contact AsterionDB',
      description:
        'Get in touch with AsterionDB for a demo, technical questions, partnerships, or press inquiries.',
    },
  },
  {
    pattern: /^\/blog\/?$/,
    meta: {
      title: 'AsterionDB Blog - Data Security, Zero-Trust, and Modern Databases',
      description:
        'Insights, deep dives, and product updates from the AsterionDB team on data security, Zero-Trust architecture, and the future of the database.',
    },
  },
  {
    pattern: /^\/blog\/[^/]+\/?$/,
    meta: {
      title: 'AsterionDB Blog',
      description:
        'Read the latest post from the AsterionDB blog on data security, Zero-Trust, and modern database architecture.',
    },
  },
  {
    pattern: /^\/news\/?$/,
    meta: {
      title: 'News - AsterionDB in the Press',
      description:
        'Announcements, coverage, and industry news from AsterionDB and our partners.',
    },
  },
  {
    pattern: /^\/support\/getting-started\/?$/,
    meta: {
      title: 'Getting Started - AsterionDB Support',
      description:
        'Step-by-step guide to getting AsterionDB running: provisioning, first login, and uploading your first content.',
    },
  },
  {
    pattern: /^\/support\/vm-database-install\/?$/,
    meta: {
      title: 'VM Database Install Guide - AsterionDB Support',
      description:
        'Install AsterionDB against a virtual-machine-based Oracle database. Full step-by-step reference.',
    },
  },
  {
    pattern: /^\/support\/stand-alone-install\/?$/,
    meta: {
      title: 'Stand-Alone Install Guide - AsterionDB Support',
      description:
        'Install a stand-alone AsterionDB Digital Bunker instance for development, evaluation, or an air-gapped deployment.',
    },
  },
  {
    pattern: /^\/support\/dbtwig-readme\/?$/,
    meta: {
      title: 'DbTwig Overview - AsterionDB Support',
      description:
        'DbTwig is the JSON-in, JSON-out middle tier that connects modern applications to the AsterionDB database.',
    },
  },
  {
    pattern: /^\/support\/react-integration-demo\/?$/,
    meta: {
      title: 'React Integration Demo - AsterionDB Support',
      description:
        'Walkthrough of the AsterionDB React example application: token setup, uploads, and playing back protected content.',
    },
  },
  {
    pattern: /^\/support\/restapi\/?$/,
    meta: {
      title: 'RESTAPI Reference - AsterionDB Support',
      description:
        'Complete reference for the AsterionDB RESTAPI package. Every entry point exposed through DbTwig, with its underlying database function or procedure.',
    },
  },
  {
    pattern: /^\/support\/faqs\/?$/,
    meta: {
      title: 'FAQs - AsterionDB Support',
      description:
        'Answers to the most common questions about AsterionDB: architecture, security, deployment, licensing, and support.',
    },
  },
  {
    pattern: /^\/support\/tutorials\/?$/,
    meta: {
      title: 'Tutorials - AsterionDB Support',
      description:
        'Guided tutorials that walk through AsterionDB features chapter by chapter.',
    },
  },
];

const FALLBACK: SeoMeta = {
  title: 'AsterionDB - Revolutionary Zero-Trust Database Platform',
  description:
    'AsterionDB delivers enterprise-grade security through the convergence of computing and storage. Zero-Trust architecture for regulated industries.',
};

export function seoForPath(pathname: string): SeoMeta {
  const normalized = pathname || '/';
  for (const r of routes) {
    if (r.pattern.test(normalized)) return r.meta;
  }
  return FALLBACK;
}

export function canonicalForPath(pathname: string): string {
  const p = pathname && pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  return `${SITE_ORIGIN}${p}`;
}

function ensureMeta(selector: string, create: () => HTMLElement): HTMLElement {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return el;
}

export function applySeo(pathname: string): void {
  const meta = seoForPath(pathname);
  const canonical = canonicalForPath(pathname);
  const image = meta.image || DEFAULT_IMAGE;

  document.title = meta.title;

  const desc = ensureMeta('meta[name="description"]', () => {
    const el = document.createElement('meta');
    el.setAttribute('name', 'description');
    return el;
  });
  desc.setAttribute('content', meta.description);

  const titleTag = ensureMeta('meta[name="title"]', () => {
    const el = document.createElement('meta');
    el.setAttribute('name', 'title');
    return el;
  });
  titleTag.setAttribute('content', meta.title);

  const canon = ensureMeta('link[rel="canonical"]', () => {
    const el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    return el;
  });
  canon.setAttribute('href', canonical);

  const setProp = (property: string, content: string) => {
    const el = ensureMeta(`meta[property="${property}"]`, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', property);
      return m;
    });
    el.setAttribute('content', content);
  };
  setProp('og:title', meta.title);
  setProp('og:description', meta.description);
  setProp('og:url', canonical);
  setProp('og:image', image);
  setProp('twitter:title', meta.title);
  setProp('twitter:description', meta.description);
  setProp('twitter:url', canonical);
  setProp('twitter:image', image);
}
