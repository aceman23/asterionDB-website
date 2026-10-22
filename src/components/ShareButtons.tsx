import React from 'react';
import { Linkedin } from 'lucide-react';

interface ShareButtonsProps {
  url: string;
  title: string;
  label?: string;
}

const XLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const ShareButtons: React.FC<ShareButtonsProps> = ({ url, title, label = 'Share this article' }) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
  const xHref = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;

  const baseClass =
    'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-semibold text-gray-600">{label}</span>
      <a
        href={linkedInHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        className={`${baseClass} bg-[#0A66C2] hover:bg-[#004182] focus-visible:ring-[#0A66C2]`}
      >
        <Linkedin className="w-4 h-4" />
        LinkedIn
      </a>
      <a
        href={xHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
        className={`${baseClass} bg-gray-900 hover:bg-black focus-visible:ring-gray-900`}
      >
        <XLogo className="w-4 h-4" />
        Post on X
      </a>
    </div>
  );
};

export default ShareButtons;
