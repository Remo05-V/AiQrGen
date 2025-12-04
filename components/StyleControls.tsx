import React from 'react';
import { QRConfig, ErrorCorrectionLevel } from '../types';

interface StyleControlsProps {
  config: QRConfig;
  onChange: (newConfig: QRConfig) => void;
}

const StyleControls: React.FC<StyleControlsProps> = ({ config, onChange }) => {
  
  const updateConfig = (key: keyof QRConfig, value: any) => {
    onChange({ ...config, [key]: value });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        updateConfig('logoUrl', event.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      updateConfig('logoUrl', undefined);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 transition-colors duration-300">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Customization</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Color Pickers */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Colors</label>
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative h-10 w-full rounded-lg overflow-hidden border border-slate-200 dark:border-slate-600 cursor-pointer">
                  <input
                    type="color"
                    value={config.fgColor}
                    onChange={(e) => updateConfig('fgColor', e.target.value)}
                    className="absolute -top-2 -left-2 w-[150%] h-[150%] cursor-pointer p-0 m-0"
                  />
                </div>
                <span className="text-xs text-slate-500 mt-1 block">Foreground</span>
              </div>
              <div className="flex-1">
                <div className="relative h-10 w-full rounded-lg overflow-hidden border border-slate-200 dark:border-slate-600 cursor-pointer">
                  <input
                    type="color"
                    value={config.bgColor}
                    onChange={(e) => updateConfig('bgColor', e.target.value)}
                    className="absolute -top-2 -left-2 w-[150%] h-[150%] cursor-pointer p-0 m-0"
                  />
                </div>
                <span className="text-xs text-slate-500 mt-1 block">Background</span>
              </div>
            </div>
          </div>
        </div>

        {/* Configuration Sliders/Selects */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              Error Correction Level
            </label>
            <select
              value={config.level}
              onChange={(e) => updateConfig('level', e.target.value as ErrorCorrectionLevel)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="L">Low (7%)</option>
              <option value="M">Medium (15%)</option>
              <option value="Q">Quartile (25%)</option>
              <option value="H">High (30%)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              Resolution ({config.size}px)
            </label>
            <input
              type="range"
              min="200"
              max="1000"
              step="50"
              value={config.size}
              onChange={(e) => updateConfig('size', parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>
        </div>
        
        {/* Logo Upload */}
        <div className="col-span-1 md:col-span-2 pt-4 border-t border-slate-100 dark:border-slate-700">
           <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-3">
              Embed Logo (Center)
           </label>
           <div className="flex items-center gap-4">
             <label className="flex-1 cursor-pointer group">
                <div className="flex items-center justify-center w-full px-4 py-3 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl hover:border-indigo-500 dark:hover:border-indigo-400 transition-colors">
                  <span className="text-sm text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    {config.logoUrl ? 'Change Logo Image' : 'Click to Upload Logo'}
                  </span>
                  <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                </div>
             </label>
             {config.logoUrl && (
               <button 
                  onClick={() => updateConfig('logoUrl', undefined)}
                  className="p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
                  title="Remove Logo"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                   <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                 </svg>
               </button>
             )}
           </div>
        </div>

      </div>
    </div>
  );
};

export default StyleControls;