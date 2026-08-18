import React from 'react';
import { GraduationCap, PlayCircle } from 'lucide-react';
import { SupportPage, IMG_BASE, TocItem } from './supportUi';

const IMG = `${IMG_BASE}/tutorials`;

interface Chapter {
  id: string;
  title: string;
  thumb: string;
  desc: string;
}

const chapters: Chapter[] = [
  {
    id: 'chapter-1',
    title: 'Chapter 1 - Getting Started',
    thumb: `${IMG}/chapter1.png`,
    desc: 'Get started quickly and easily with AsterionDB by watching this video. In this video we will introduce the AsterionDB Digital Bunker and show you how to start writing applications following the patterns and techniques that power AsterionDB.',
  },
  {
    id: 'chapter-2',
    title: 'Chapter 2 - Wiring up DbTwig',
    thumb: `${IMG}/chapter2.png`,
    desc: 'Chapter 2 will show you how to wire-up a function in a package to DbTwig and call the function from a browser URL.',
  },
  {
    id: 'chapter-3',
    title: 'Chapter 3 - Data Layer APIs',
    thumb: `${IMG}/chapter3.png`,
    desc: 'Chapter 3 will show you how to create a procedure in a package and call the procedure from Postman. We will also cover some API design highlights and considerations.',
  },
  {
    id: 'chapter-4',
    title: 'Chapter 4 - Parameters & Error Handling',
    thumb: `${IMG}/chapter4.png`,
    desc: 'Chapter 4 explores how error handling is implemented using DbTwig and the patterns promoted by AsterionDB. You also learn about hard data-types and parameter checking.',
  },
  {
    id: 'chapter-5',
    title: 'Chapter 5 - Integrating to AsterionDB',
    thumb: `${IMG}/chapter5.png`,
    desc: 'Chapter 5 shows you how to integrate to the AsterionDB Digital Bunker.',
  },
];

const sections: TocItem[] = chapters.map((c) => ({ id: c.id, title: c.title }));

const TutorialsPage: React.FC = () => (
  <SupportPage
    breadcrumbTitle="Tutorials"
    badge={{ icon: <GraduationCap className="w-4 h-4" />, label: 'Video Tutorials' }}
    eyebrow="The AsterionDB Converged Computing Platform"
    title="Learning AsterionDB - Tutorials"
    intro="Work through the AsterionDB tutorial series at your own pace. Each chapter builds on the last, taking you from your first look at the Digital Bunker all the way to a fully integrated application."
    sections={sections}
    ctaSubject="Tutorials Help - AsterionDB"
  >
    <div className="space-y-16 mt-8">
      {chapters.map((c) => (
        <section key={c.id} id={c.id} className="scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Tutorial {c.title}</h2>
          <p className="text-gray-700 leading-relaxed mb-6">{c.desc}</p>
          <div className="relative rounded-xl overflow-hidden border border-gray-200 shadow-sm group">
            <img src={c.thumb} alt={`Tutorial ${c.title}`} className="w-full aspect-video object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-blue-900/40 flex flex-col items-center justify-center text-center text-white">
              <PlayCircle className="w-16 h-16 mb-3 drop-shadow-lg" />
              <p className="font-semibold drop-shadow">Video coming soon</p>
              <p className="text-sm text-blue-100 drop-shadow">The tutorial video will play here once it is available.</p>
            </div>
          </div>
        </section>
      ))}
    </div>
  </SupportPage>
);

export default TutorialsPage;
