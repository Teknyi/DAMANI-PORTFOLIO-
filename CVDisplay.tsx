import React from 'react';
import { useTheme } from '../context/ThemeContext';

interface CVDisplayProps {
  cvData: any;
  language: 'fr' | 'ar' | 'en';
  t: any;
}

const CVDisplay: React.FC<CVDisplayProps> = ({ cvData, language, t }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const isRTL = language === 'ar';

  return (
    <div className={`space-y-8 ${isRTL ? 'text-right' : 'text-left'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Experience Section */}
      <section className={`rounded-2xl p-6 md:p-8 border shadow-lg ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        <h2 className={`text-2xl font-bold mb-6 flex items-center gap-3 ${isDark ? 'text-white' : 'text-[#0A2F6C]'}`}>
          <span className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDark ? 'bg-slate-700' : 'bg-[#0A2F6C]/10'}`}>
            <svg className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </span>
          {t.experience}
        </h2>
        <div className="space-y-6">
          {cvData.experience.map((exp: any, index: number) => (
            <div key={index} className={`relative pl-8 border-l-2 ${isDark ? 'border-slate-600 hover:border-blue-500' : 'border-[#4A7B9D]/30 hover:border-[#0A2F6C]'} transition-colors ${isRTL ? 'pr-8 pl-0 border-l-0 border-r-2' : ''}`}>
              <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full ${isDark ? 'bg-blue-500' : 'bg-[#0A2F6C]'} ${isRTL ? '-left-auto -right-[9px]' : ''}`} />
              <div className="mb-2">
                <h3 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-[#2C3E50]'}`}>{exp.title[language]}</h3>
                <p className={`font-medium ${isDark ? 'text-blue-400' : 'text-[#4A7B9D]'}`}>{exp.company}</p>
              </div>
              <div className={`flex flex-wrap items-center gap-4 text-sm mb-3 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {exp.location}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {exp.period}
                </span>
              </div>
              <ul className="space-y-2">
                {(exp.bullets[language] || []).map((bullet: string, bIndex: number) => (
                  <li key={bIndex} className={`flex items-start gap-2 ${isDark ? 'text-slate-300' : 'text-[#2C3E50]'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${isDark ? 'bg-blue-500' : 'bg-[#4A7B9D]'}`}></span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section className={`rounded-2xl p-6 md:p-8 border shadow-lg ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-[#F8F9FA] border-gray-200'}`}>
        <h2 className={`text-2xl font-bold mb-6 flex items-center gap-3 ${isDark ? 'text-white' : 'text-[#0A2F6C]'}`}>
          <span className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDark ? 'bg-slate-700' : 'bg-[#0A2F6C]/10'}`}>
            <svg className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
          </span>
          {t.education}
        </h2>
        <div className="grid gap-4">
          {cvData.education.map((edu: any, index: number) => (
            <div key={index} className={`rounded-xl p-4 border ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-200'} hover:${isDark ? 'border-blue-500' : 'border-[#0A2F6C]/30'} transition-colors`}>
              <h3 className={`text-lg font-semibold mb-1 ${isDark ? 'text-white' : 'text-[#2C3E50]'}`}>{edu.degree[language]}</h3>
              <p className={`font-medium ${isDark ? 'text-blue-400' : 'text-[#4A7B9D]'}`}>{edu.institution}</p>
              <div className={`flex flex-wrap items-center gap-4 text-sm mt-2 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
                <span>{edu.location}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-[#0A2F6C]/10 text-[#0A2F6C]'}`}>{edu.year}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className={`rounded-2xl p-6 md:p-8 border shadow-lg ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        <h2 className={`text-2xl font-bold mb-6 flex items-center gap-3 ${isDark ? 'text-white' : 'text-[#0A2F6C]'}`}>
          <span className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDark ? 'bg-slate-700' : 'bg-[#0A2F6C]/10'}`}>
            <svg className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </span>
          {t.skills}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {cvData.skills.map((skill: any, index: number) => (
            <div
              key={index}
              className={`rounded-lg px-4 py-3 border ${isDark ? 'bg-slate-700 border-slate-600 text-slate-300 hover:border-blue-500' : 'bg-[#F8F9FA] border-gray-200 text-[#2C3E50] hover:border-[#0A2F6C]/30'} hover:${isDark ? 'bg-slate-600' : 'bg-[#0A2F6C]/5'} transition-all duration-300`}
            >
              <span className="text-sm font-medium">
                {language === 'ar' ? skill.nameAr : language === 'en' ? skill.nameEn : skill.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Languages Section */}
      <section className={`rounded-2xl p-6 md:p-8 border shadow-lg ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-[#F8F9FA] border-gray-200'}`}>
        <h2 className={`text-2xl font-bold mb-6 flex items-center gap-3 ${isDark ? 'text-white' : 'text-[#0A2F6C]'}`}>
          <span className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDark ? 'bg-slate-700' : 'bg-[#0A2F6C]/10'}`}>
            <svg className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
            </svg>
          </span>
          {t.languages}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cvData.languages.map((lang: any, index: number) => (
            <div
              key={index}
              className={`rounded-xl p-4 border ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-200'} hover:${isDark ? 'border-blue-500' : 'border-[#0A2F6C]/30'} transition-all duration-300`}
            >
              <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-[#2C3E50]'}`}>{lang.lang}</h3>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[1, 2, 3].map((level) => (
                    <div
                      key={level}
                      className={`w-3 h-3 rounded-full ${level <= (lang.lang === 'Arabe' ? 3 : lang.lang === 'Français' ? 3 : 2) ? (isDark ? 'bg-blue-500' : 'bg-[#0A2F6C]') : (isDark ? 'bg-slate-600' : 'bg-gray-200')}`}
                    />
                  ))}
                </div>
                <span className={`text-sm ${isDark ? 'text-blue-400' : 'text-[#4A7B9D]'}`}>
                  {language === 'ar' ? lang.levelAr : language === 'en' ? lang.levelEn : lang.level}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className={`backdrop-blur-sm rounded-2xl p-6 md:p-8 border ${isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-[#0A2F6C]/5 border-[#0A2F6C]/30'}`}>
        <h2 className={`text-2xl font-bold mb-6 flex items-center gap-3 ${isDark ? 'text-white' : 'text-[#0A2F6C]'}`}>
          <span className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDark ? 'bg-slate-700' : 'bg-[#0A2F6C]/10'}`}>
            <svg className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </span>
          {t.contact}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`flex items-center gap-3 ${isDark ? 'text-slate-300' : 'text-[#2C3E50]'}`}>
            <svg className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>{cvData.contact.email}</span>
          </div>
          <div className={`flex items-center gap-3 ${isDark ? 'text-slate-300' : 'text-[#2C3E50]'}`}>
            <svg className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>{cvData.contact.phone}</span>
          </div>
          <div className={`flex items-center gap-3 ${isDark ? 'text-slate-300' : 'text-[#2C3E50]'}`}>
            <svg className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{cvData.contact.location}</span>
          </div>
          <div className={`flex items-center gap-3 ${isDark ? 'text-slate-300' : 'text-[#2C3E50]'}`}>
            <svg className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            <span>{cvData.contact.linkedin}</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CVDisplay;