import React, { useMemo, useState } from 'react';
import { Terminal, Search } from 'lucide-react';
import { SupportPage, SectionHeading, Prose, Callout } from './supportUi';
import { restApiEntries } from './restApiEntries';

const RestApiPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return restApiEntries;
    return restApiEntries.filter(
      (e) => e.ep.toLowerCase().includes(q) || e.pl.toLowerCase().includes(q) || e.desc.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <SupportPage
      breadcrumbTitle="RESTAPI Reference"
      badge={{ icon: <Terminal className="w-4 h-4" />, label: 'API Reference' }}
      eyebrow="The AsterionDB Converged Computing Platform"
      title="RESTAPI Package Reference"
      intro="The complete set of entry points exposed by the AsterionDB RESTAPI package. Each entry point accepts a JSON string of parameters and returns a JSON string, making it easy to call from any HTTP client."
      ctaSubject="RESTAPI Help - AsterionDB"
    >
      <SectionHeading id="overview">Overview</SectionHeading>
      <Prose>
        The <strong>restapi</strong> package is the database front-end for the AsterionDB Digital Bunker. It defines every entry
        point that a RESTAPI client can call through the DbTwig middle-tier. Every entry point takes a single JSON parameter object
        and returns its result as a JSON string, so you can work with the entire API using nothing more than standard HTTP requests
        and JSON.
      </Prose>
      <Callout variant="note">
        Each entry point below lists its public API name (the value you send to DbTwig) alongside the underlying database function or
        procedure. There are {restApiEntries.length} entry points in total.
      </Callout>

      <SectionHeading id="entry-points">API Entry Points</SectionHeading>
      <div className="relative my-6">
        <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search entry points by name or description..."
          className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-colors"
        />
      </div>
      <p className="text-sm text-gray-500 mb-6">
        Showing {filtered.length} of {restApiEntries.length} entry points
      </p>

      {filtered.length === 0 ? (
        <p className="text-gray-600 py-8 text-center">No entry points match &ldquo;{query}&rdquo;.</p>
      ) : (
        <div className="space-y-4">
          {filtered.map((e) => (
            <div
              id={e.ep}
              key={e.ep}
              className="scroll-mt-24 rounded-lg border border-gray-200 bg-white p-5 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <code className="text-blue-700 font-semibold text-base">{e.ep}</code>
                <span
                  className={`text-xs font-medium uppercase tracking-wide rounded-full px-2.5 py-0.5 ${
                    e.kind === 'procedure' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {e.kind || 'function'}
                </span>
                <code className="text-xs text-gray-500 font-mono">{e.pl}</code>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{e.desc}</p>
              {e.params && e.params.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Parameters</h4>
                  <dl className="rounded-md border border-gray-200 divide-y divide-gray-200 overflow-hidden">
                    {e.params.map((p) => (
                      <div key={p.name} className="grid grid-cols-1 sm:grid-cols-[minmax(0,10rem)_1fr] gap-1 sm:gap-4 px-3 py-2 bg-gray-50">
                        <dt className="font-mono text-xs text-blue-700">{p.name}</dt>
                        <dd className="text-sm text-gray-700">{p.desc}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              {e.returns && e.returns.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Returns</h4>
                  <dl className="rounded-md border border-gray-200 divide-y divide-gray-200 overflow-hidden">
                    {e.returns.map((r) => (
                      <div key={r.name} className="grid grid-cols-1 sm:grid-cols-[minmax(0,10rem)_1fr] gap-1 sm:gap-4 px-3 py-2 bg-emerald-50/40">
                        <dt className="font-mono text-xs text-emerald-700">{r.name}</dt>
                        <dd className="text-sm text-gray-700">{r.desc}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </SupportPage>
  );
};

export default RestApiPage;
