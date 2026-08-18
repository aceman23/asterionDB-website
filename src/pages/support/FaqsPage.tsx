import React, { useMemo, useState } from 'react';
import { HelpCircle, Search, ChevronDown } from 'lucide-react';
import { SupportPage, TocItem } from './supportUi';
import { faqCategories } from './faqData';

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const FaqsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<string | null>(null);

  const sections: TocItem[] = faqCategories.map((c) => ({ id: slug(c.cat), title: c.cat }));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqCategories;
    return faqCategories
      .map((c) => ({
        ...c,
        questions: c.questions.filter(
          (item) =>
            item.q.toLowerCase().includes(q) || item.ans.some((a) => a.text.toLowerCase().includes(q))
        ),
      }))
      .filter((c) => c.questions.length > 0);
  }, [query]);

  const total = faqCategories.reduce((n, c) => n + c.questions.length, 0);

  return (
    <SupportPage
      breadcrumbTitle="FAQs"
      badge={{ icon: <HelpCircle className="w-4 h-4" />, label: 'Frequently Asked Questions' }}
      eyebrow="The AsterionDB Converged Computing Platform"
      title="Frequently Asked Questions"
      intro="Answers to the questions we hear most often about AsterionDB — what it is, how it is licensed, how to install it, and how to build and secure applications with it."
      sections={query.trim() ? undefined : sections}
      ctaSubject="FAQ Question - AsterionDB"
    >
      <div className="relative my-8">
        <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the FAQs..."
          className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-colors"
        />
      </div>
      <p className="text-sm text-gray-500 mb-8">
        {query.trim()
          ? `${filtered.reduce((n, c) => n + c.questions.length, 0)} of ${total} answers match`
          : `${total} answers across ${faqCategories.length} topics`}
      </p>

      {filtered.length === 0 ? (
        <p className="text-gray-600 py-8 text-center">No answers match &ldquo;{query}&rdquo;.</p>
      ) : (
        filtered.map((c) => (
          <section key={c.cat} className="mb-12">
            <h2 id={slug(c.cat)} className="scroll-mt-24 text-2xl font-bold text-gray-900 mb-5">
              {c.cat}
            </h2>
            <div className="space-y-3">
              {c.questions.map((item) => {
                const id = `${slug(c.cat)}--${slug(item.q)}`;
                const isOpen = open === id;
                return (
                  <div key={id} className="rounded-lg border border-gray-200 bg-white overflow-hidden">
                    <button
                      onClick={() => setOpen(isOpen ? null : id)}
                      className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 hover:bg-gray-50 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="font-semibold text-gray-900">{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-blue-600 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-gray-700 leading-relaxed text-sm space-y-3">
                        {item.ans.map((a, i) =>
                          a.tag === 'li' ? (
                            <ul key={i} className="list-disc pl-5">
                              <li>{a.text}</li>
                            </ul>
                          ) : (
                            <p key={i}>{a.text}</p>
                          )
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))
      )}
    </SupportPage>
  );
};

export default FaqsPage;
