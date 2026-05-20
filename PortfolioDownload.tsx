import React, { useState } from 'react';

interface PortfolioDownloadProps {
  t: any;
  theme?: 'light' | 'dark';
  language: 'fr' | 'ar' | 'en';
}

const portfolioFiles = [
  {
    id: 'cv-fr',
    name: 'CV Français',
    description: 'Version française complète',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    color: 'amber'
  },
  {
    id: 'cv-ar',
    name: 'السيرة الذاتية العربية',
    description: 'النموذج العربي الكامل',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    color: 'blue'
  },
  {
    id: 'cv-en',
    name: 'CV English',
    description: 'Complete English version',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    color: 'purple'
  },
  {
    id: 'cover-fr',
    name: 'Lettre de Motivation FR',
    description: 'Lettre de motivation française',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: 'rose'
  },
  {
    id: 'cover-en',
    name: 'Cover Letter EN',
    description: 'English cover letter',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: 'cyan'
  },
  {
    id: 'references',
    name: 'Lettres de Référence',
    description: 'Documents de recommandation',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'emerald'
  }
];

const PortfolioDownload: React.FC<PortfolioDownloadProps> = ({ t, theme = 'dark', language }) => {
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const getThemeClasses = () => ({
    bg: theme === 'dark' ? 'bg-slate-800/50' : 'bg-white/80',
    text: {
      primary: theme === 'dark' ? 'text-white' : 'text-slate-800',
      secondary: theme === 'dark' ? 'text-slate-300' : 'text-slate-600',
      muted: theme === 'dark' ? 'text-slate-400' : 'text-slate-500',
      accent: theme === 'dark' ? 'text-amber-400' : 'text-orange-600',
    },
    border: {
      primary: theme === 'dark' ? 'border-slate-700/50' : 'border-orange-200',
    },
    button: theme === 'dark'
      ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-purple-500/30'
      : 'bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white shadow-violet-500/30',
    disabled: theme === 'dark' ? 'bg-slate-700 text-slate-400' : 'bg-slate-200 text-slate-400',
  });

  const classes = getThemeClasses();

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; hover: string; icon: string }> = {
      amber: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', hover: 'hover:border-amber-500 hover:bg-amber-500/20', icon: 'text-amber-400' },
      blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', hover: 'hover:border-blue-500 hover:bg-blue-500/20', icon: 'text-blue-400' },
      purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', hover: 'hover:border-purple-500 hover:bg-purple-500/20', icon: 'text-purple-400' },
      rose: { bg: 'bg-rose-500/10', border: 'border-rose-500/30', hover: 'hover:border-rose-500 hover:bg-rose-500/20', icon: 'text-rose-400' },
      cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', hover: 'hover:border-cyan-500 hover:bg-cyan-500/20', icon: 'text-cyan-400' },
      emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', hover: 'hover:border-emerald-500 hover:bg-emerald-500/20', icon: 'text-emerald-400' },
    };
    return colors[color] || colors.amber;
  };

  const toggleFile = (fileId: string) => {
    setSelectedFiles(prev =>
      prev.includes(fileId) ? prev.filter(id => id !== fileId) : [...prev, fileId]
    );
  };

  const selectAll = () => {
    setSelectedFiles(portfolioFiles.map(f => f.id));
  };

  const handleDownload = () => {
    if (selectedFiles.length > 0) {
      setIsGenerating(true);
      setTimeout(() => {
        setIsGenerating(false);
        alert(`Téléchargement du portfolio: ${selectedFiles.join(', ')}`);
      }, 2000);
    }
  };

  return (
    <div className="mt-8 max-w-4xl mx-auto">
      <div className={`${classes.bg} backdrop-blur-xl rounded-2xl p-6 ${classes.border.primary}`}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className={`text-xl font-bold mb-1 ${classes.text.primary}`}>{t.portfolio}</h3>
            <p className={`text-sm ${classes.text.muted}`}>{t.portfolioDesc}</p>
          </div>
          <button
            onClick={selectAll}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              theme === 'dark'
                ? 'bg-slate-700 text-white hover:bg-slate-600'
                : 'bg-orange-100 text-orange-600 hover:bg-orange-200'
            }`}
          >
            Tout sélectionner
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {portfolioFiles.map((file) => {
            const colors = getColorClasses(file.color);
            const isSelected = selectedFiles.includes(file.id);

            return (
              <button
                key={file.id}
                onClick={() => toggleFile(file.id)}
                className={`relative p-4 rounded-xl border-2 transition-all duration-300 ${colors.bg} ${colors.border} ${colors.hover}`}
              >
                <div className={`${colors.icon} mb-2`}>
                  {file.icon}
                </div>
                <p className={`font-medium text-sm ${classes.text.primary}`}>{file.name}</p>
                <p className={`text-xs mt-1 ${classes.text.muted}`}>{file.description}</p>
                {isSelected && (
                  <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between">
          <p className={`text-sm ${classes.text.muted}`}>
            {selectedFiles.length} fichier(s) sélectionné(s)
          </p>
          <button
            onClick={handleDownload}
            disabled={selectedFiles.length === 0 || isGenerating}
            className={`px-8 py-3 rounded-xl font-semibold text-lg transition-all duration-300 ${
              selectedFiles.length > 0
                ? `${classes.button} shadow-lg transform hover:scale-[1.02]`
                : `${classes.disabled} cursor-not-allowed`
            }`}
          >
            {isGenerating ? (
              <span className="flex items-center gap-3">
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Préparation en cours...
              </span>
            ) : (
              <span className="flex items-center gap-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                Télécharger le Portfolio
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PortfolioDownload;