import React from 'react';

type FounderQuote = {
  id: string;
  quote: string;
  context?: string;
};

const quotes: FounderQuote[] = [
  {
    id: 'pqc-hndl',
    context: 'On Post-Quantum & Harvest Now, Decrypt Later',
    quote:
      "A threat actor trying to steal top-secret images doesn't know where they live inside sixteen 125-gigabyte tablespace files. The database knows — and to get the data out, you have to run the database, which puts you right back inside our security enclave. You'd be better off cracking the DBA password than using a quantum computer to decrypt the files.",
  },
  // Add future quotes here.
];

const FounderStatements: React.FC = () => {
  const isSingle = quotes.length === 1;

  return (
    <div>
      {/* Section Header */}
      <section className="bg-gradient-to-r from-gray-900 via-slate-800 to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="scroll-animate text-sm font-semibold tracking-widest uppercase text-blue-400 mb-4">
            In His Own Words
          </p>
          <h2 className="scroll-animate text-3xl md:text-4xl font-bold">
            Statements by Founder Steve Guilford
          </h2>
        </div>
      </section>

      {/* Quotes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isSingle ? (
            <SingleQuoteCard quote={quotes[0]} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {quotes.map((q) => (
                <QuoteCard key={q.id} quote={q} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

const SingleQuoteCard: React.FC<{ quote: FounderQuote }> = ({ quote }) => {
  return (
    <div className="scroll-animate max-w-3xl mx-auto">
      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 md:p-12 shadow-sm relative">
        {/* Large decorative quote mark */}
        <span
          className="absolute top-6 left-8 text-7xl md:text-8xl font-serif text-blue-200 leading-none select-none pointer-events-none"
          aria-hidden="true"
        >
          &ldquo;
        </span>

        {/* Context label */}
        {quote.context && (
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 mb-6 relative z-10">
            {quote.context}
          </p>
        )}

        {/* Quote text */}
        <blockquote className="relative z-10 mb-8">
          <p className="text-xl md:text-2xl text-gray-800 leading-relaxed font-light">
            {quote.quote}
          </p>
        </blockquote>

        {/* Attribution */}
        <div className="relative z-10 flex items-center gap-4 pt-6 border-t border-gray-200">
          <img
            src="/image.png"
            alt="Steve Guilford"
            className="w-14 h-14 rounded-full object-cover border-2 border-gray-200"
          />
          <div>
            <p className="font-bold text-gray-900">Steve Guilford</p>
            <p className="text-sm text-gray-500 italic">President & Founder, AsterionDB</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const QuoteCard: React.FC<{ quote: FounderQuote }> = ({ quote }) => {
  return (
    <div className="scroll-animate">
      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 shadow-sm relative h-full flex flex-col hover-lift">
        {/* Decorative quote mark */}
        <span
          className="absolute top-4 left-6 text-6xl font-serif text-blue-200 leading-none select-none pointer-events-none"
          aria-hidden="true"
        >
          &ldquo;
        </span>

        {/* Context label */}
        {quote.context && (
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-4 relative z-10">
            {quote.context}
          </p>
        )}

        {/* Quote text */}
        <blockquote className="relative z-10 mb-6 flex-1">
          <p className="text-lg text-gray-800 leading-relaxed font-light">
            {quote.quote}
          </p>
        </blockquote>

        {/* Attribution */}
        <div className="relative z-10 flex items-center gap-3 pt-5 border-t border-gray-200">
          <img
            src="/image.png"
            alt="Steve Guilford"
            className="w-11 h-11 rounded-full object-cover border-2 border-gray-200"
          />
          <div>
            <p className="font-bold text-gray-900 text-sm">Steve Guilford</p>
            <p className="text-xs text-gray-500 italic">President & Founder, AsterionDB</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FounderStatements;
