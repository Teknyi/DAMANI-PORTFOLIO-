import React, { useState } from 'react';

interface DownloadOptionsProps {
  onDownload: (format: string) => void;
  t: any;
  language: 'fr' | 'ar' | 'en';
  theme?: 'light' | 'dark';
}

const DownloadOptions: React.FC<DownloadOptionsProps> = ({ onDownload, t, language, theme = 'dark' }) => {
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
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
      ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-amber-500/30'
      : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-orange-500/30',
    disabled: theme === 'dark' ? 'bg-slate-700 text-slate-400' : 'bg-slate-200 text-slate-400',
  });

  const classes = getThemeClasses();

  const formatOptions = [
    { id: 'professional-fr', color: 'amber' },
    { id: 'professional-ar', color: 'blue' },
    { id: 'professional-en', color: 'purple' },
    { id: 'compact-fr', color: 'rose' },
    { id: 'compact-ar', color: 'pink' },
    { id: 'compact-en', color: 'cyan' },
  ];

  const getAccentColor = (colorName: string) => {
    const colors: Record<string, { bg: string; border: string; hover: string; icon: string }> = {
      amber: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', hover: 'hover:border-amber-500 hover:bg-amber-500/20', icon: 'text-amber-400' },
      blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', hover: 'hover:border-blue-500 hover:bg-blue-500/20', icon: 'text-blue-400' },
      purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', hover: 'hover:border-purple-500 hover:bg-purple-500/20', icon: 'text-purple-400' },
      rose: { bg: 'bg-rose-500/10', border: 'border-rose-500/30', hover: 'hover:border-rose-500 hover:bg-rose-500/20', icon: 'text-rose-400' },
      pink: { bg: 'bg-pink-500/10', border: 'border-pink-500/30', hover: 'hover:border-pink-500 hover:bg-pink-500/20', icon: 'text-pink-400' },
      cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', hover: 'hover:border-cyan-500 hover:bg-cyan-500/20', icon: 'text-cyan-400' },
    };
    return colors[colorName] || colors.amber;
  };

  const getFormatName = (formatId: string) => {
    const [type, lang] = formatId.split('-');
    const formatType = type === 'professional' ? t.professional : t.compact;
    const langName = lang === 'fr' ? 'Français' : lang === 'ar' ? 'العربية' : 'English';
    return `${formatType} - ${langName}`;
  };

  const handleDownload = () => {
    if (selectedFormat) {
      setIsGenerating(true);
      setTimeout(() => {
        setIsGenerating(false);
        onDownload(selectedFormat);
      }, 1500);
    }
  };

  return (
    <div className="mt-8 max-w-4xl mx-auto">
      <div className={`${classes.bg} backdrop-blur-xl rounded-2xl p-6 ${classes.border.primary}`}>
        <h3 className={`text-xl font-bold mb-2 ${classes.text.primary}`}>{t.downloadTitle}</h3>
        <p className={`text-sm mb-6 ${classes.text.muted}`}>{t.downloadSubtitle}</p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {formatOptions.map((format) => {
            const colors = getAccentColor(format.color);
            const isSelected = selectedFormat === format.id;

            return (
              <button
                key={format.id}
                onClick={() => setSelectedFormat(format.id)}
                className={`relative p-4 rounded-xl border-2 transition-all duration-300 ${colors.bg} ${colors.border} ${colors.hover}`}
              >
                <div className={`${colors.icon} mb-2`}>
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className={`font-medium text-sm ${classes.text.primary}`}>{getFormatName(format.id)}</p>
                {isSelected && (
                  <div className="absolute top-2 right-2">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={handleDownload}
          disabled={!selectedFormat || isGenerating}
          className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
            selectedFormat ? `${classes.button} shadow-lg transform hover:scale-[1.02]` : `${classes.disabled} cursor-not-allowed`
          }`}
        >
          {isGenerating ? (
            <span className="flex items-center justify-center gap-3">
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Génération en cours...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              {t.downloadPdf}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default DownloadOptions;