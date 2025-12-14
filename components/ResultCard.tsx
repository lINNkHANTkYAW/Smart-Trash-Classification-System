import React from 'react';
import { ClassificationResult, WasteCategory, Language } from '../types';
import { translations } from '../utils/translations';

interface ResultCardProps {
  result: ClassificationResult;
  onReset: () => void;
  language: Language;
}

const getCategoryColor = (category: WasteCategory) => {
  switch (category) {
    case WasteCategory.PLASTIC: return 'bg-blue-100 text-blue-800 border-blue-200';
    case WasteCategory.PAPER: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case WasteCategory.METAL: return 'bg-gray-100 text-gray-800 border-gray-200';
    case WasteCategory.ORGANIC: return 'bg-green-100 text-green-800 border-green-200';
    case WasteCategory.GLASS: return 'bg-teal-100 text-teal-800 border-teal-200';
    case WasteCategory.ELECTRONIC: return 'bg-red-100 text-red-800 border-red-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const getCategoryIcon = (category: WasteCategory) => {
    switch (category) {
        case WasteCategory.PLASTIC: return '🥤';
        case WasteCategory.PAPER: return '📰';
        case WasteCategory.METAL: return '🥫';
        case WasteCategory.ORGANIC: return '🍏';
        case WasteCategory.GLASS: return '🏺';
        case WasteCategory.ELECTRONIC: return '🔋';
        default: return '🗑️';
    }
}

const ResultCard: React.FC<ResultCardProps> = ({ result, onReset, language }) => {
  const t = translations[language];
  const colorClass = getCategoryColor(result.category);
  const icon = getCategoryIcon(result.category);

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-lg overflow-hidden animate-fade-in-up transition-all">
      <div className={`p-6 border-b-4 ${colorClass.replace('bg-', 'border-').split(' ')[2]}`}>
        <div className="flex items-center justify-between mb-2">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${colorClass}`}>
                {t.categories[result.category]}
            </span>
            <span className="text-xs text-gray-500 font-mono">
                Conf: {result.confidence}%
            </span>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mt-2 flex items-center gap-3">
           <span className="text-4xl">{icon}</span> {result.detectedItem}
        </h2>
      </div>

      <div className="p-6">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">{t.recyclingTip}</h3>
        <p className="text-gray-700 leading-relaxed mb-6">
          {result.disposalTip}
        </p>

        <button 
            onClick={onReset}
            className="w-full py-3 px-4 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v3.2a1 1 0 11-2 0V13.099a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
            </svg>
            {t.scanAnother}
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
