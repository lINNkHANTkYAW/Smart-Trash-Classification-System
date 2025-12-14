import React, { useState, useCallback } from 'react';
import CameraFeed from './components/CameraFeed';
import ResultCard from './components/ResultCard';
import HistoryList from './components/HistoryList';
import { classifyWasteImage } from './services/geminiService';
import { ClassificationResult, HistoryItem, Language, WasteCategory } from './types';
import { translations } from './utils/translations';

const App: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentResult, setCurrentResult] = useState<ClassificationResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('en');

  const t = translations[language];

  const handleImageCapture = useCallback(async (base64Image: string) => {
    setIsProcessing(true);
    setError(null);
    try {
      const result = await classifyWasteImage(base64Image, language);
      setCurrentResult(result);
      
      // Add to history
      const newHistoryItem: HistoryItem = {
        ...result,
        id: Date.now().toString(),
        timestamp: Date.now(),
        imageUrl: base64Image
      };
      
      setHistory(prev => [newHistoryItem, ...prev].slice(0, 10)); // Keep last 10
    } catch (err) {
      setError(err instanceof Error ? err.message : t.unknownError);
    } finally {
      setIsProcessing(false);
    }
  }, [language, t]);

  const handleReset = () => {
    setCurrentResult(null);
    setError(null);
  };

  const toggleLanguage = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <div className="min-h-screen pb-12 px-4 sm:px-6">
      {/* Header */}
      <header className="pt-8 pb-6 text-center max-w-md mx-auto relative">
        <div className="absolute right-0 top-8">
            <div className="flex bg-white rounded-lg p-1 shadow-sm border border-gray-200">
                <button 
                    onClick={() => toggleLanguage('en')}
                    className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${language === 'en' ? 'bg-green-600 text-white shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                    EN
                </button>
                <button 
                    onClick={() => toggleLanguage('my')}
                    className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${language === 'my' ? 'bg-green-600 text-white shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                    MY
                </button>
            </div>
        </div>

        <div className="flex items-center justify-center gap-2 mb-2 mt-4 sm:mt-0">
            <div className="bg-green-600 p-2 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{t.appTitle}</h1>
        </div>
        <p className="text-gray-500 text-sm font-medium">{t.appSubtitle}</p>
      </header>

      <main className="max-w-md mx-auto">
        {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <p>{error}</p>
            </div>
        )}

        {currentResult ? (
          <ResultCard result={currentResult} onReset={handleReset} language={language} />
        ) : (
          <>
            <div className="bg-white p-2 rounded-3xl shadow-sm border border-gray-100 mb-8">
                <CameraFeed 
                    onCapture={handleImageCapture} 
                    isProcessing={isProcessing}
                    language={language}
                />
            </div>
            
            <div className="text-center mb-8">
                <p className="text-gray-500 text-sm mb-4">
                    {t.pointCamera}
                </p>
                <div className="flex justify-center gap-2 flex-wrap">
                    {[WasteCategory.PLASTIC, WasteCategory.PAPER, WasteCategory.METAL, WasteCategory.ORGANIC].map(cat => (
                        <span key={cat} className="text-[10px] uppercase font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded border border-gray-200">
                            {t.categories[cat]}
                        </span>
                    ))}
                </div>
            </div>
          </>
        )}

        <HistoryList history={history} language={language} />
      </main>
    </div>
  );
};

export default App;
