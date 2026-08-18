import React, { useEffect, useState } from 'react';
import { GraduationCap, PlayCircle, X } from 'lucide-react';
import { SupportPage, IMG_BASE } from './supportUi';

const IMG = `${IMG_BASE}/tutorials`;

interface Chapter {
  id: string;
  title: string;
  thumb: string;
  desc: string;
  video?: string;
  duration?: string;
}

// To enable a video, drop the file into the /public folder
// (e.g. /public/videos/chapter1.mp4) and set the `video` field to
// its path from the site root (e.g. "/videos/chapter1.mp4").
const chapters: Chapter[] = [
  {
    id: 'chapter-1',
    title: 'Chapter 1 - Getting Started',
    thumb: `${IMG}/chapter1.png`,
    desc: 'An introduction to the AsterionDB Digital Bunker and how to start writing applications with the AsterionDB patterns.',
    video: ''https://cloud-eval.asteriondb.com/streaming/stream_object?2AY7S0LVXJFQEF0SR14ZPKOVWK86GUSM,
  },
  {
    id: 'chapter-2',
    title: 'Chapter 2 - Wiring up DbTwig',
    thumb: `${IMG}/chapter2.png`,
    desc: 'How to wire up a function in a package to DbTwig and call it directly from a browser URL.',
    video: 'https://cloud-eval.asteriondb.com/streaming/stream_object?4XN2MACQGG2G84SQWA4ZDPQI1RSP6HU6',
  },
  {
    id: 'chapter-3',
    title: 'Chapter 3 - Data Layer APIs',
    thumb: `${IMG}/chapter3.png`,
    desc: 'Create a procedure in a package and call it from Postman, with a walkthrough of API design highlights and considerations.',
    video: 'https://cloud-eval.asteriondb.com/streaming/stream_object?HQMKGV6BLDS5LZXYQ0F3XK8Y54PV3BYB',
  },
  {
    id: 'chapter-4',
    title: 'Chapter 4 - Parameters & Error Handling',
    thumb: `${IMG}/chapter4.png`,
    desc: 'Error handling with DbTwig, plus hard data-types and parameter checking using the AsterionDB patterns.',
    video: 'https://cloud-eval.asteriondb.com/streaming/stream_object?KAKBTSM7GELHB3BRJROTMDJYBPZW9D26',
  },
  {
    id: 'chapter-5',
    title: 'Chapter 5 - Integrating to AsterionDB',
    thumb: `${IMG}/chapter5.png`,
    desc: 'A guided walkthrough of integrating your application with the AsterionDB Digital Bunker.',
    video: 'https://cloud-eval.asteriondb.com/streaming/stream_object?0PO4IXEOSY3X7M6T919CG1104SYJVQNR',
  },
];

const TutorialsPage: React.FC = () => {
  const [active, setActive] = useState<Chapter | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [active]);

  return (
    <SupportPage
      breadcrumbTitle="Tutorials"
      badge={{ icon: <GraduationCap className="w-4 h-4" />, label: 'Video Tutorials' }}
      eyebrow="The AsterionDB Converged Computing Platform"
      title="Learning AsterionDB - Tutorials"
      intro="Work through the AsterionDB tutorial series at your own pace. Each chapter builds on the last, taking you from your first look at the Digital Bunker all the way to a fully integrated application."
      ctaSubject="Tutorials Help - AsterionDB"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 mt-4">
        {chapters.map((c) => {
          const hasVideo = Boolean(c.video && c.video.trim());
          return (
            <article
              key={c.id}
              id={c.id}
              className={`scroll-mt-24 group ${hasVideo ? 'cursor-pointer' : 'cursor-default'}`}
              onClick={() => hasVideo && setActive(c)}
              onKeyDown={(e) => {
                if (!hasVideo) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActive(c);
                }
              }}
              role={hasVideo ? 'button' : undefined}
              tabIndex={hasVideo ? 0 : undefined}
              aria-label={hasVideo ? `Play ${c.title}` : c.title}
            >
              <div className="relative rounded-xl overflow-hidden bg-gray-900 aspect-video shadow-sm ring-1 ring-gray-200 group-hover:ring-blue-300 transition-all">
                <img
                  src={c.thumb}
                  alt={c.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <PlayCircle className="w-9 h-9 text-blue-700" />
                  </div>
                </div>
                {!hasVideo && (
                  <span className="absolute bottom-2 right-2 text-[11px] font-semibold uppercase tracking-wide bg-black/70 text-white px-2 py-0.5 rounded">
                    Coming soon
                  </span>
                )}
                {hasVideo && c.duration && (
                  <span className="absolute bottom-2 right-2 text-[11px] font-semibold bg-black/80 text-white px-1.5 py-0.5 rounded">
                    {c.duration}
                  </span>
                )}
              </div>
              <div className="mt-3">
                <h2 className="text-base font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-blue-700 transition-colors">
                  {c.title}
                </h2>
                <p className="text-sm text-gray-600 mt-1 leading-relaxed line-clamp-3">{c.desc}</p>
              </div>
            </article>
          );
        })}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${active.title} video player`}
        >
          <div
            className="relative w-full max-w-5xl bg-black rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-video w-full bg-black">
              <video
                key={active.video}
                src={active.video}
                poster={active.thumb}
                controls
                autoPlay
                playsInline
                className="w-full h-full"
              >
                Your browser does not support playing this video.
              </video>
            </div>
            <div className="p-4 sm:p-5 bg-white">
              <h3 className="text-lg font-semibold text-gray-900">{active.title}</h3>
              <p className="text-sm text-gray-600 mt-1 leading-relaxed">{active.desc}</p>
            </div>
          </div>
        </div>
      )}
    </SupportPage>
  );
};

export default TutorialsPage;
