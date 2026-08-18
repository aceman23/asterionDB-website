import React from 'react';
import { Link } from 'react-router-dom';
import { Info, Lightbulb, AlertTriangle, ChevronRight } from 'lucide-react';

export const IMG_BASE = '/images/support';

export interface TocItem {
  id: string;
  title: string;
}

export const Callout: React.FC<{ variant?: 'note' | 'tip' | 'warning'; children: React.ReactNode }> = ({
  variant = 'note',
  children,
}) => {
  const styles = {
    note: { border: 'border-blue-200', bg: 'bg-blue-50', icon: <Info className="w-5 h-5 text-blue-600" /> },
    tip: { border: 'border-emerald-200', bg: 'bg-emerald-50', icon: <Lightbulb className="w-5 h-5 text-emerald-600" /> },
    warning: { border: 'border-amber-200', bg: 'bg-amber-50', icon: <AlertTriangle className="w-5 h-5 text-amber-600" /> },
  }[variant];

  return (
    <div className={`flex gap-3 rounded-lg border ${styles.border} ${styles.bg} p-4 my-6`}>
      <div className="flex-shrink-0 mt-0.5">{styles.icon}</div>
      <div className="text-gray-700 text-sm leading-relaxed">{children}</div>
    </div>
  );
};

export const CodeBlock: React.FC<{ children: string }> = ({ children }) => (
  <pre className="bg-slate-900 text-slate-100 rounded-lg p-4 my-6 overflow-x-auto text-sm leading-relaxed">
    <code>{children}</code>
  </pre>
);

export const Figure: React.FC<{ src: string; alt: string; href?: string }> = ({ src, alt, href }) => {
  const image = (
    <img src={src} alt={alt} className="w-full rounded-lg border border-gray-200 shadow-sm" loading="lazy" />
  );
  return (
    <figure className="my-8">
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="block hover:opacity-95 transition-opacity">
          {image}
        </a>
      ) : (
        image
      )}
      <figcaption className="text-center text-sm text-gray-500 mt-3">{alt}</figcaption>
    </figure>
  );
};

export const SectionHeading: React.FC<{ id: string; children: React.ReactNode; sub?: boolean }> = ({ id, children, sub }) => (
  <h2
    id={id}
    className={`scroll-mt-24 font-bold text-gray-900 ${sub ? 'text-2xl mt-12 mb-4' : 'text-3xl mt-16 mb-6'}`}
  >
    {children}
  </h2>
);

export const Prose: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`text-gray-700 leading-relaxed mb-4 ${className}`}>{children}</p>
);

export const Bullets: React.FC<{ items: React.ReactNode[] }> = ({ items }) => (
  <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
    {items.map((it, i) => (
      <li key={i}>{it}</li>
    ))}
  </ul>
);

const Breadcrumb: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex items-center text-sm text-blue-200 mb-6 flex-wrap">
    <Link to="/resources" className="hover:text-white transition-colors">Resources</Link>
    <ChevronRight className="w-4 h-4 mx-1" />
    <span>Support</span>
    <ChevronRight className="w-4 h-4 mx-1" />
    <span className="text-white">{title}</span>
  </div>
);

export const TableOfContents: React.FC<{ sections: TocItem[] }> = ({ sections }) => (
  <div className="my-12 rounded-xl border border-gray-200 bg-gray-50 p-6">
    <h2 className="text-lg font-bold text-gray-900 mb-4">Table of Contents</h2>
    <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-2 list-none">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className="flex items-start gap-2 text-blue-700 hover:text-blue-900 transition-colors">
            <span className="text-gray-400 font-mono text-sm mt-0.5">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-sm">{s.title}</span>
          </a>
        </li>
      ))}
    </ol>
  </div>
);

export const SupportCTA: React.FC<{ subject: string }> = ({ subject }) => (
  <div className="mt-16 rounded-xl bg-gradient-to-br from-blue-900 to-blue-700 text-white p-8 text-center">
    <h2 className="text-2xl font-bold mb-3">Need a hand?</h2>
    <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
      Most steps are simple, but we&rsquo;re happy to help you get up and running. Reach out and we&rsquo;ll walk you through it.
    </p>
    <a
      href={`mailto:sales@asteriondb.com?subject=${encodeURIComponent(subject)}`}
      className="inline-flex items-center bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300"
    >
      Contact Support
    </a>
  </div>
);

interface SupportPageProps {
  eyebrow?: string;
  breadcrumbTitle: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  badge?: { icon: React.ReactNode; label: string };
  sections?: TocItem[];
  ctaSubject: string;
  children: React.ReactNode;
  /** Optional content rendered between the intro area and the table of contents (e.g. marketplace image, video). */
  preToc?: React.ReactNode;
}

export const SupportPage: React.FC<SupportPageProps> = ({
  eyebrow,
  breadcrumbTitle,
  title,
  intro,
  badge,
  sections,
  ctaSubject,
  children,
  preToc,
}) => (
  <div className="bg-white">
    <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-16 left-10 w-32 h-32 bg-blue-600 rounded-full opacity-10 animate-float"></div>
        <div className="absolute bottom-16 right-20 w-24 h-24 bg-blue-500 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <Breadcrumb title={breadcrumbTitle} />
        {badge && (
          <div className="inline-flex items-center bg-blue-800/60 border border-blue-500/40 rounded-full px-4 py-2 mb-6">
            <span className="mr-2 text-blue-200">{badge.icon}</span>
            <span className="text-blue-100 font-medium text-sm">{badge.label}</span>
          </div>
        )}
        {eyebrow && (
          <p className="text-blue-200 uppercase tracking-wide text-sm font-semibold mb-3">{eyebrow}</p>
        )}
        <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">{title}</h1>
        <p className="text-xl text-blue-100 leading-relaxed max-w-3xl">{intro}</p>
      </div>
    </section>

    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {preToc}
      {sections && sections.length > 0 && <TableOfContents sections={sections} />}
      <article>{children}</article>
      <SupportCTA subject={ctaSubject} />
    </div>
  </div>
);
