import React from 'react';
import { useTheme } from '../context/ThemeContext';

interface LanguageSelectorProps {
  language: 'fr' | 'ar' | 'en';
  setLanguage: (lang: 'fr' | 'ar' | 'en') => void;
}

const languages = [
  { code: 'fr' as const, label: 'FR', name: 'Français' },
  { code: 'ar' as const, label: 'ع', name: 'العربية' },
  { code: 'en' as const, label: 'EN', name: 'English' },
];

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ language, setLanguage }) => {
  const { theme } = useTheme();

  const getThemeClasses = () => ({
    container: theme === 'dark' ? 'bg-slate-800/50' : 'bg-white/80',
    active: theme === 'dark'
      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30'
      : 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/30',
    inactive: theme === 'dark'
      ? 'text-slate-400 hover:text-white hover:bg-slate-700'
      : 'text-slate-600 hover:text-orange-600 hover:bg-orange-100',
  });

  const classes = getThemeClasses();

  return (
    <div className={`flex items-center gap-2 rounded-lg p-1 ${classes.container}`}>
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={`px-3 py-2 rounded-md font-medium transition-all duration-300 ${
            language === lang.code ? classes.active : classes.inactive
          }`}
          title={lang.name}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSelector;