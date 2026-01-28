
import React, { useState } from 'react';
import { CustomIndex, SpectralLayer } from '../types';

interface SidebarProps {
  onAnalyze: (customIdx?: CustomIndex, weatherKey?: string) => void;
  isLoading: boolean;
  aoiActive: boolean;
  activeLayer: SpectralLayer;
  onLayerChange: (layer: SpectralLayer) => void;
  onExport: () => void;
  aoiStats: { hectares: string; acres: string; sqMeters: string; radius?: string } | null;
  onOpenDeck: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onAnalyze, isLoading, aoiActive, activeLayer, onLayerChange, onExport, aoiStats, onOpenDeck }) => {
  const layers: SpectralLayer[] = ['True Color (RGB)', 'NDVI Health', 'Soil Moisture Heatmap', 'Thermal Irradiance'];
  const [idxName, setIdxName] = useState('EVI');
  const [idxFormula, setIdxFormula] = useState('(NIR - Red) / (NIR + 6*Red - 7.5*Blue + 1)');
  const [weatherKey, setWeatherKey] = useState('');

  return (
    <div className="w-80 h-full bg-slate-900 border-r border-slate-800 p-6 flex flex-col z-20 shadow-2xl overflow-y-auto">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">GeoGrowth</h1>
          <p className="text-[10px] font-bold text-emerald-500 tracking-widest uppercase">Spectral Intel</p>
        </div>
      </div>

      <div className="space-y-8 flex-1">
        <section>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Boundary Selection</h3>
            <button 
              onClick={onOpenDeck}
              className="text-[9px] font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase border-b border-indigo-500/30"
            >
              Launch Deck
            </button>
          </div>
          {aoiActive && aoiStats ? (
            <div className="p-4 bg-emerald-500/5 border border-emerald-500/30 rounded-2xl space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Hectares:</span>
                <span className="font-mono text-white font-bold">{aoiStats.hectares}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Acres:</span>
                <span className="font-mono text-emerald-400 font-bold">{aoiStats.acres}</span>
              </div>
            </div>
          ) : (
            <p className="text-[11px] text-slate-500 leading-relaxed italic">
              Draw an area on the map to calculate land measurements and start spectral analysis.
            </p>
          )}
        </section>

        <section>
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Weather Configuration</h3>
          <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2 mb-1">
              <svg className="w-3 h-3 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">OpenWeatherMap API Key</span>
            </div>
            <input 
              type="password"
              value={weatherKey}
              onChange={(e) => setWeatherKey(e.target.value)}
              placeholder="ENTER API KEY" 
              className="bg-transparent w-full text-[10px] font-mono text-emerald-400 outline-none border-b border-slate-800 focus:border-emerald-500/50 pb-1 transition-colors"
            />
          </div>
        </section>

        <section>
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Custom Algorithm</h3>
          <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <input 
              value={idxName}
              onChange={(e) => setIdxName(e.target.value)}
              placeholder="LABEL" 
              className="bg-transparent w-full text-[11px] font-bold text-emerald-400 outline-none uppercase"
            />
            <textarea 
              value={idxFormula}
              onChange={(e) => setIdxFormula(e.target.value)}
              placeholder="FORMULA" 
              className="bg-transparent w-full text-[10px] font-mono text-slate-400 outline-none h-14 resize-none"
            />
          </div>
        </section>

        <section>
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Spectral Layer</h3>
          <div className="grid grid-cols-1 gap-1.5">
            {layers.map((layer) => (
              <button 
                key={layer} 
                onClick={() => onLayerChange(layer)}
                className={`flex items-center justify-between px-3 py-2 rounded-xl border transition-all ${
                  activeLayer === layer ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'text-slate-400 border-transparent hover:bg-slate-800'
                }`}
              >
                <span className="text-[11px] font-medium">{layer}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <button
        onClick={() => onAnalyze({ name: idxName, formula: idxFormula }, weatherKey)}
        disabled={!aoiActive || isLoading}
        className={`w-full py-4 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all mt-6 ${
          !aoiActive || isLoading ? 'bg-slate-800 text-slate-600' : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg'
        }`}
      >
        {isLoading ? 'Scanning...' : 'Initiate Scan'}
      </button>
    </div>
  );
};

export default Sidebar;
