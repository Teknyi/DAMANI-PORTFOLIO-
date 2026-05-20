import React from 'react';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  language: 'fr' | 'ar' | 'en';
  setLanguage: (lang: 'fr' | 'ar' | 'en') => void;
  cvData: any;
  t: any;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage, cvData, t }) => {
  const { theme, toggleTheme } = useTheme();
  const isRTL = language === 'ar';

  const languages = [
    { code: 'fr' as const, label: 'FR', name: 'Français' },
    { code: 'ar' as const, label: 'ع', name: 'العربية' },
    { code: 'en' as const, label: 'EN', name: 'English' },
  ];

  return (
    <header className="bg-gradient-to-br from-[#0A2F6C] to-[#4A7B9D] text-white relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Top Bar with Language Selector & Download */}
        <div className="flex justify-between items-center mb-8">
          <a
            href="/aziz-damani-cv.html"
            download="DAMANI_AZIZ_CV.pdf"
            className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-300 text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>{language === 'fr' ? 'CV PDF' : language === 'ar' ? 'السيرة' : 'CV PDF'}</span>
          </a>
          <div className="flex items-center gap-2 rounded-lg p-1 bg-white/10 backdrop-blur-sm">
            <button
              onClick={toggleTheme}
              className="px-3 py-2 rounded-md text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300"
              title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707-12.728-.707-.707 12.728 12.728.707z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                  language === lang.code
                    ? 'bg-white text-[#0A2F6C] shadow-lg'
                    : 'text-white/80 hover:text-white hover:bg-white/20'
                }`}
                title={lang.name}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Header Content */}
        <div className={`flex flex-col md:flex-row items-center gap-8 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
          {/* Profile Photo */}
          <div className="relative flex-shrink-0">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl">
              <img
                src={cvData.photo}
                alt={cvData.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%230A2F6C" width="200" height="200"/%3E%3Ctext fill="%23fff" font-size="80" x="50" y="120" font-family="Arial"%3EAD%3C/text%3E%3C/svg%3E';
                }}
              />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#4A7B9D] rounded-full flex items-center justify-center border-2 border-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          {/* Name and Title */}
          <div className={`text-center md:${isRTL ? 'text-right' : 'text-left'} flex-1`}>
            <p className="text-sm md:text-base text-white/80 mb-2 tracking-widest uppercase">
              {t.title}
            </p>
            <h1 className="text-3xl md:text-5xl font-bold mb-3 tracking-tight">
              {cvData.name}
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-6 max-w-xl">
              {cvData.title}
            </p>

            {/* Contact Info */}
            <div className={`flex flex-wrap justify-center md:justify-${isRTL ? 'end' : 'start'} gap-4 md:gap-6`}>
              <a href={`mailto:${cvData.contact.email}`} className="flex items-center gap-2 text-sm hover:text-white/80 transition-colors">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="hidden sm:inline">{cvData.contact.email}</span>
              </a>
              <a href={`tel:${cvData.contact.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-sm hover:text-white/80 transition-colors">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span className="hidden sm:inline">{cvData.contact.phone}</span>
              </a>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="hidden sm:inline">{cvData.contact.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;