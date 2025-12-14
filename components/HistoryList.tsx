import React from 'react';
import { HistoryItem, WasteCategory, Language } from '../types';
import { translations } from '../utils/translations';

interface HistoryListProps {
  history: HistoryItem[];
  language: Language;
}

const getCategoryColor = (category: WasteCategory) => {
    switch (category) {
      case WasteCategory.PLASTIC: return 'text-blue-600 bg-blue-50';
      case WasteCategory.PAPER: return 'text-yellow-600 bg-yellow-50';
      case WasteCategory.METAL: return 'text-gray-600 bg-gray-50';
      case WasteCategory.ORGANIC: return 'text-green-600 bg-green-50';
      case WasteCategory.GLASS: return 'text-teal-600 bg-teal-50';
      case WasteCategory.ELECTRONIC: return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
};

const HistoryList: React.FC<HistoryListProps> = ({ history, language }) => {
  const t = translations[language];

  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-md mx-auto mt-8">
      <h3 className="text-lg font-bold text-gray-800 mb-4 px-1">{t.recentScans}</h3>
      <div className="space-y-3">
        {history.map((item) => (
          <div key={item.id} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 transition hover:shadow-md">
            <div className="h-16 w-16 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
              <img src={item.imageUrl} alt={item.detectedItem} className="h-full w-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {item.detectedItem}
              </p>
              <div className="flex items-center gap-2 mt-1">
                 <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${getCategoryColor(item.category)}`}>
                    {t.categories[item.category]}
                 </span>
                 <span className="text-xs text-gray-400">
                    {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                 </span>
              </div>
            </div>
            <div className="text-right">
                <span className="block text-xs font-bold text-gray-400">{item.confidence}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryList;
