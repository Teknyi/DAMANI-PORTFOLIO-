import React from 'react';

interface DownloadButtonProps {
  language: 'fr' | 'ar' | 'en';
}

const DownloadButton: React.FC<DownloadButtonProps> = ({ language }) => {
  const labels = {
    fr: { text: 'Télécharger PDF', icon: 'PDF' },
    ar: { text: 'تحميل السيرة', icon: 'PDF' },
    en: { text: 'Download CV', icon: 'PDF' },
  };

  const label = labels[language];

  return (
    <a
      href="/aziz-damani-cv.pdf"
      download="DAMANI_AZIZ_CV.pdf"
      className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-[#0A2F6C] to-[#4A7B9D] text-white rounded-xl hover:from-[#0A2F6C]/90 hover:to-[#4A7B9D]/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] font-medium"
    >
      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <span className="text-sm md:text-base">{label.text}</span>
    </a>
  );
};

export default DownloadButton;