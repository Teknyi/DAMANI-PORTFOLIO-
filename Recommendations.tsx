import React from 'react';
import { useTheme } from '../context/ThemeContext';

interface Recommendation {
  name: string;
  role: {
    fr: string;
    ar: string;
    en: string;
  };
  text: {
    fr: string;
    ar: string;
    en: string;
  };
}

interface RecommendationsProps {
  recommendations: Recommendation[];
  language: 'fr' | 'ar' | 'en';
  t: any;
}

const Recommendations: React.FC<RecommendationsProps> = ({ recommendations, language, t }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const isRTL = language === 'ar';

  return (
    <section id="recommendations" className="mt-12">
      <h2 className={`text-3xl font-bold mb-8 text-center flex items-center justify-center gap-3 ${isDark ? 'text-white' : 'text-[#0A2F6C]'}`}>
        <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0A2F6C] to-[#4A7B9D] dark:from-blue-600 dark:to-slate-600 flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </span>
        {t.recommendations}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((rec, index) => (
          <div
            key={index}
            className={`backdrop-blur-sm rounded-2xl p-6 border shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-500 ${isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-gray-200'} ${isRTL ? 'text-right' : 'text-left'}`}
          >
            <div className="mb-4">
              <div className={`flex items-center gap-4 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0A2F6C] to-[#4A7B9D] dark:from-blue-600 dark:to-slate-600 flex items-center justify-center text-white font-bold text-lg">
                  {rec.name.split(' ').slice(-1)[0].charAt(0)}
                </div>
                <div>
                  <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-[#2C3E50]'}`}>{rec.name}</h3>
                  <p className={`text-sm ${isDark ? 'text-blue-400' : 'text-[#4A7B9D]'}`}>{rec.role[language]}</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <svg className={`w-8 h-8 absolute ${isRTL ? '-right-2 top-0' : '-left-2 top-0'} ${isDark ? 'text-blue-500/20' : 'text-[#0A2F6C]/20'}`} fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className={`leading-relaxed pl-6 ${isDark ? 'text-slate-300' : 'text-[#2C3E50]'}`}>{rec.text[language]}</p>
            </div>

            <div className={`mt-4 pt-4 border-t flex items-center gap-2 ${isDark ? 'border-slate-700' : 'border-[#E9ECEF]'}`}>
              <div className="flex -space-x-2">
                {[1, 2, 3].map((star) => (
                  <svg key={star} className={`w-4 h-4 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
                {language === 'fr' ? 'Recommandé' : language === 'ar' ? 'موصى به' : 'Recommended'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Trust Indicators */}
      <div className={`mt-8 flex flex-wrap justify-center gap-6 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
        <div className="flex items-center gap-2">
          <svg className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span>{language === 'fr' ? 'Vérifié' : language === 'ar' ? 'موثق' : 'Verified'}</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>+15 {language === 'fr' ? "ans d'expérience" : language === 'ar' ? 'سنة خبرة' : "years experience"}</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span>3 {language === 'fr' ? 'Références' : language === 'ar' ? 'مراجع' : 'References'}</span>
        </div>
      </div>
    </section>
  );
};

export default Recommendations;