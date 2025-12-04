import React, { useState, useEffect } from 'react';
import QRCanvas from './components/QRCanvas';
import InputPanel from './components/InputPanel';
import StyleControls from './components/StyleControls';
import { QRConfig } from './types';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  
  // Initialize QR Config
  const [qrConfig, setQrConfig] = useState<QRConfig>({
    value: 'https://gemini.google.com',
    fgColor: '#000000',
    bgColor: '#ffffff',
    level: 'Q', // Quartile default
    size: 500,
    logoSize: 0.2 // 20% of QR size
  });

  // Handle Dark Mode Class on Body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen p-4 md:p-8 font-sans ${darkMode ? 'dark' : ''}`}>
      
      {/* Header */}
      <header className="max-w-7xl mx-auto flex justify-between items-center mb-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            AI<span className="text-indigo-600 dark:text-indigo-400">QR</span> Gen
          </h1>
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors shadow-sm"
          title="Toggle Theme"
        >
          {darkMode ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          )}
        </button>
      </header>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Inputs & Controls */}
        <div className="lg:col-span-7 space-y-8">
          <section className="animate-fade-in-up" style={{ animationDelay: '0ms' }}>
            <InputPanel 
              currentValue={qrConfig.value}
              onUpdate={(val) => setQrConfig({ ...qrConfig, value: val })}
            />
          </section>
          
          <section className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <StyleControls 
              config={qrConfig}
              onChange={setQrConfig}
            />
          </section>

          <footer className="text-center text-slate-400 text-sm py-4">
             Powered by Google Gemini & React
          </footer>
        </div>

        {/* Right Column: Sticky Preview */}
        <div className="lg:col-span-5 relative">
          <div className="sticky top-8 space-y-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
             <div className="flex items-center justify-between mb-2 px-2">
                <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Live Preview</h3>
                <span className="text-xs font-mono text-slate-400">
                   {qrConfig.size}x{qrConfig.size}px • {qrConfig.level}
                </span>
             </div>
             
             <QRCanvas config={qrConfig} />

             {/* Usage Tip */}
             <div className="bg-indigo-50 dark:bg-slate-800/50 p-4 rounded-xl border border-indigo-100 dark:border-slate-700">
               <h4 className="text-sm font-semibold text-indigo-900 dark:text-indigo-300 mb-1">
                 Did you know?
               </h4>
               <p className="text-xs text-indigo-700 dark:text-indigo-400/80">
                 You can use AI Magic mode to instantly generate WiFi login codes for guests without typing complex formatting strings manually.
               </p>
             </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;