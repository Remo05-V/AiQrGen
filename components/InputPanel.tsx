import React, { useState } from 'react';
import { TabMode } from '../types';
import { generateFormattedQRData } from '../services/geminiService';

interface InputPanelProps {
  onUpdate: (value: string) => void;
  currentValue: string;
}

const InputPanel: React.FC<InputPanelProps> = ({ onUpdate, currentValue }) => {
  const [activeTab, setActiveTab] = useState<TabMode>(TabMode.URL);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAiSubmit = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    try {
      const result = await generateFormattedQRData(aiPrompt);
      onUpdate(result);
    } catch (e) {
      alert("Failed to generate content.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 transition-colors duration-300">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Content</h2>
      
      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-100 dark:bg-slate-900/50 p-1 rounded-xl mb-6">
        {Object.values(TabMode).map((mode) => (
          <button
            key={mode}
            onClick={() => setActiveTab(mode)}
            className={`
              flex-1 py-2 text-sm font-medium rounded-lg transition-all
              ${activeTab === mode 
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' 
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'}
            `}
          >
            {mode}
          </button>
        ))}
      </div>

      {/* Input Areas */}
      <div className="min-h-[160px]">
        {activeTab === TabMode.URL && (
          <div className="space-y-3 animate-fade-in-up">
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">Website URL</label>
            <input
              type="url"
              inputMode="url"
              placeholder="https://example.com"
              value={currentValue}
              onChange={(e) => onUpdate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            />
            <p className="text-xs text-slate-400">Enter a valid URL including http:// or https://</p>
          </div>
        )}

        {activeTab === TabMode.TEXT && (
          <div className="space-y-3 animate-fade-in-up">
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">Plain Text</label>
            <textarea
              rows={4}
              placeholder="Enter your message here..."
              value={currentValue}
              onChange={(e) => onUpdate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
            />
          </div>
        )}

        {activeTab === TabMode.AI && (
          <div className="space-y-3 animate-fade-in-up">
             <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">
               Describe what you need
             </label>
             <div className="relative">
              <textarea
                rows={3}
                placeholder="e.g. Create a WiFi code for Network 'Guest' with password '1234'"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-indigo-100 dark:border-slate-600 bg-indigo-50/50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
              />
              <button
                onClick={handleAiSubmit}
                disabled={isGenerating || !aiPrompt}
                className="absolute bottom-3 right-3 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Generate with AI"
              >
                {isGenerating ? (
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
             </div>
             <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700">
                <span className="text-xs font-semibold text-slate-500 uppercase">Generated Data Preview:</span>
                <p className="text-sm font-mono text-slate-700 dark:text-slate-300 break-all mt-1">
                  {currentValue || "Waiting for AI..."}
                </p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InputPanel;