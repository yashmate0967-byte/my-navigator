
import React from 'react';
import { AnalysisOutcome } from '../types';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, BarChart, Bar
} from 'recharts';

interface AnalysisDisplayProps {
  data: AnalysisOutcome | null;
  onClose: () => void;
}

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ data, onClose }) => {
  if (!data) return null;

  const {
    dossier_metadata: meta,
    geochemical_analysis: geo,
    spectral_indices: spec,
    stress_metrics: stress,
    growth_forecast: forecast,
    executive_summary: summary
  } = data;

  const radarData = [
    { subject: 'Nitrogen', value: geo.nitrogen },
    { subject: 'Phosphorus', value: geo.phosphorus },
    { subject: 'Potassium', value: geo.potassium },
    { subject: 'Moisture', value: parseFloat(geo.soil_moisture) || 0 },
    { subject: 'Stability', value: 85 }, // Static baseline for visualization
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Optimal': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case 'Warning': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case 'Degraded': return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
      default: return 'text-slate-500 bg-slate-500/10 border-slate-700';
    }
  };

  const getStressColor = (score: number) => {
    if (score < 30) return 'text-emerald-500';
    if (score < 60) return 'text-amber-500';
    return 'text-rose-500';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end pointer-events-none p-4">
      <div className="w-full max-w-4xl h-[94vh] bg-slate-950 shadow-[0_0_80px_rgba(0,0,0,0.9)] rounded-[40px] border border-slate-800 pointer-events-auto flex flex-col overflow-hidden animate-in slide-in-from-right duration-500 backdrop-blur-3xl">
        
        {/* Header - Dossier Identity */}
        <div className="p-8 bg-slate-900/40 border-b border-slate-800/50 flex justify-between items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full border ${getStatusColor(meta.region_status)}`}>
                {meta.region_status}
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">Geospatial Dossier</h2>
            </div>
            <div className="flex gap-4 items-center text-[11px] font-mono text-slate-500 uppercase">
              <span>{meta.calculated_hectares} Hectares</span>
              <div className="w-1 h-1 bg-slate-700 rounded-full" />
              <span>CI: {meta.confidence_interval}</span>
            </div>
          </div>
          
          <button onClick={onClose} className="p-3 bg-slate-900 border border-slate-800 rounded-full text-slate-500 hover:text-white transition-all shadow-xl group">
            <svg className="w-6 h-6 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
          
          {/* Top Grid: Executive Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-slate-900/50 p-6 rounded-3xl border border-slate-800/50">
              <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Executive Summary</h3>
              <p className="text-sm text-slate-300 leading-relaxed font-medium italic">"{summary}"</p>
            </div>
            
            <div className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800/50 flex flex-col justify-center text-center">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Ecosystem Stress</span>
              <div className={`text-4xl font-mono font-bold ${getStressColor(stress.score)}`}>
                {stress.score}<span className="text-sm opacity-50 ml-1">%</span>
              </div>
              <span className="text-[9px] text-slate-600 uppercase font-bold mt-1">Factor: {stress.primary_factor}</span>
            </div>
          </div>

          {/* Core Analysis Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Domain A: Geochemical Matrix */}
            <div className="bg-slate-900/40 rounded-3xl border border-slate-800/50 p-6">
              <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-500" /> Geochemical Availability
              </h3>
              <div className="h-64 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 'bold' }} />
                    <Radar name="Value" dataKey="value" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.2} strokeWidth={3} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <span className="text-[9px] font-bold text-slate-600 uppercase block mb-1">Substrate pH</span>
                  <span className="text-xl font-mono font-bold text-white">{geo.ph_level.toFixed(1)}</span>
                </div>
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <span className="text-[9px] font-bold text-slate-600 uppercase block mb-1">Soil Moisture</span>
                  <span className="text-xl font-mono font-bold text-blue-400">{geo.soil_moisture}</span>
                </div>
              </div>
            </div>

            {/* Domain B: Spectral Intelligence */}
            <div className="bg-slate-900/40 rounded-3xl border border-slate-800/50 p-6 flex flex-col">
              <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" /> Spectral Tensors
              </h3>
              <div className="space-y-8 flex-1">
                <div className="space-y-3">
                  <div className="flex justify-between items-end text-[11px] font-bold text-slate-400 uppercase">
                    <span>NDVI (Photosynthesis)</span>
                    <span className="text-lg font-mono text-emerald-400">{(spec.ndvi * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${spec.ndvi * 100}%` }} />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-end text-[11px] font-bold text-slate-400 uppercase">
                    <span>EVI (Enhanced)</span>
                    <span className="text-lg font-mono text-blue-400">{(spec.evi * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${spec.evi * 100}%` }} />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-end text-[11px] font-bold text-slate-400 uppercase">
                    <span>SAVI (Soil Adjusted)</span>
                    <span className="text-lg font-mono text-amber-400">{(spec.savi * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500" style={{ width: `${spec.savi * 100}%` }} />
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-slate-800">
                <h4 className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mb-4">90-Day Growth Projection</h4>
                <div className="h-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={forecast}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                      <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 9 }} axisLine={false} tickLine={false} />
                      <Tooltip 
                        cursor={{ fill: '#ffffff05' }} 
                        contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '8px', fontSize: '10px' }} 
                      />
                      <Bar dataKey="projection" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* Dossier Footer Info */}
          <div className="p-6 bg-slate-900/20 border border-slate-800/50 rounded-2xl flex justify-between items-center text-[9px] text-slate-600 font-mono uppercase tracking-widest">
            <span>Security Level: Classified</span>
            <span>Gen-3 Spectral Processor Active</span>
            <span>Ref: {Math.random().toString(36).substring(2, 9).toUpperCase()}</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AnalysisDisplay;
