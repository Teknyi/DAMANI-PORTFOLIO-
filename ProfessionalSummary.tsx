import React from 'react';
import { useTheme } from '../context/ThemeContext';

interface ProfessionalSummaryProps {
  cvData: any;
  language: 'fr' | 'ar' | 'en';
  t: any;
}

const ProfessionalSummary: React.FC<ProfessionalSummaryProps> = ({ cvData, language, t }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const isRTL = language === 'ar';

  return (
    <div className={`mb-12 ${isRTL ? 'text-right' : 'text-left'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Professional Objective - Hero Card */}
      <div className="bg-gradient-to-br from-[#0A2F6C] to-[#4A7B9D] dark:from-blue-900 dark:to-slate-800 rounded-2xl p-8 md:p-10 text-white mb-8 shadow-xl">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1 min-w-[280px]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-sm font-medium bg-white/10 px-4 py-2 rounded-full">
                {language === 'fr' ? 'Cible : KNOUZ Mining' :
                 language === 'ar' ? 'الهدف: KNOUZ Mining' :
                 'Target: KNOUZ Mining'}
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">{t.objective}</h2>
            <p className="text-lg leading-relaxed opacity-90">{cvData.objective[language]}</p>
          </div>
        </div>
      </div>

      {/* Summary Section */}
      <div className={`rounded-2xl p-6 md:p-8 border shadow-lg ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center gap-3 mb-6">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDark ? 'bg-slate-700' : 'bg-[#0A2F6C]/10'}`}>
            <svg className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#0A2F6C]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-[#2C3E50]'}`}>{t.summary}</h3>
        </div>
        <p className={`leading-relaxed text-base md:text-lg ${isDark ? 'text-slate-300' : 'text-[#2C3E50]'}`}>
          {cvData.summary[language]}
        </p>

        {/* Key Strengths */}
        <div className={`mt-6 pt-6 border-t ${isDark ? 'border-slate-700' : 'border-[#E9ECEF]'}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '💰', label: { fr: 'Optimisation des coûts', ar: 'تحسين التكاليف', en: 'Cost Optimization' } },
              { icon: '🔗', label: { fr: 'Supply Chain', ar: 'سلسلة التوريد', en: 'Supply Chain' } },
              { icon: '📦', label: { fr: 'Logistique', ar: 'اللوجستيك', en: 'Logistics' } },
              { icon: '👥', label: { fr: 'Management', ar: 'إدارة الفرق', en: 'Team Management' } }
            ].map((item, index) => (
              <div key={index} className={`rounded-xl p-4 text-center ${isDark ? 'bg-slate-700' : 'bg-[#F8F9FA]'}`}>
                <span className="text-2xl mb-2 block">{item.icon}</span>
                <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-[#2C3E50]'}`}>{item.label[language]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalSummary;