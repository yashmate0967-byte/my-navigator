
import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import AnalysisDisplay from './components/AnalysisDisplay';
import Presentation from './components/Presentation';
import { analyzeRegion } from './services/geminiService';
import { AnalysisOutcome, Coordinates, CustomIndex, SpectralLayer } from './types';

// Access global L from window to ensure leaflet-draw plugin is correctly attached
declare const L: any;

const App: React.FC = () => {
  const [aoiActive, setAoiActive] = useState(false);
  const [activeLayer, setActiveLayer] = useState<SpectralLayer>('True Color (RGB)');
  const [monthsBack, setMonthsBack] = useState(6);
  const [analysisData, setAnalysisData] = useState<AnalysisOutcome | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aoiStats, setAoiStats] = useState<{ hectares: string; acres: string; sqMeters: string; radius?: string } | null>(null);
  const [showPresentation, setShowPresentation] = useState(false);
  
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const drawItemsRef = useRef<any>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [15.0, 75.0],
      zoom: 6,
      zoomControl: false,
    });

    L.tileLayer('https://{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}', {
      maxZoom: 20,
      subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
      attribution: 'Map data &copy; Google'
    }).addTo(map);

    const drawnItems = new L.FeatureGroup();
    map.addLayer(drawnItems);
    drawItemsRef.current = drawnItems;

    if (L.Control.Draw) {
      const drawControl = new L.Control.Draw({
        edit: { featureGroup: drawnItems },
        draw: {
          polygon: { 
            shapeOptions: { color: '#10b981', fillOpacity: 0.3, weight: 2 },
            showArea: true,
            allowIntersection: false,
          },
          rectangle: { shapeOptions: { color: '#10b981', fillOpacity: 0.3, weight: 2 }, showArea: true },
          circle: { shapeOptions: { color: '#10b981', fillOpacity: 0.3, weight: 2 }, showRadius: true },
          polyline: false, 
          marker: false, 
          circlemarker: false,
        }
      });
      map.addControl(drawControl);
    }

    const calculateStats = (layer: any) => {
      let areaInSqMeters = 0;
      let radiusStr = undefined;

      if (layer instanceof L.Circle) {
        const radius = layer.getRadius();
        areaInSqMeters = Math.PI * Math.pow(radius, 2);
        radiusStr = `${radius.toFixed(1)}m`;
      } else if (layer.getLatLngs) {
        const latlngs = layer.getLatLngs();
        // Use Leaflet's built-in area calculation for polygons/rectangles
        areaInSqMeters = L.GeometryUtil.geodesicArea(latlngs[0]);
      }

      const hectares = areaInSqMeters / 10000;
      const acres = hectares * 2.47105;

      setAoiStats({
        hectares: `${hectares.toLocaleString(undefined, { maximumFractionDigits: 3 })} ha`,
        acres: `${acres.toLocaleString(undefined, { maximumFractionDigits: 3 })} ac`,
        sqMeters: `${Math.round(areaInSqMeters).toLocaleString()} m²`,
        radius: radiusStr
      });
    };

    map.on(L.Draw.Event.CREATED, (e: any) => {
      drawnItems.clearLayers();
      const layer = e.layer;
      drawnItems.addLayer(layer);
      setAoiActive(true);
      calculateStats(layer);
    });

    map.on(L.Draw.Event.EDITED, (e: any) => {
      const layers = e.layers;
      layers.eachLayer((layer: any) => {
        calculateStats(layer);
      });
    });

    map.on(L.Draw.Event.DELETED, () => {
      setAoiActive(false);
      setAoiStats(null);
    });

    L.control.zoom({ position: 'topright' }).addTo(map);
    mapRef.current = map;

    return () => { map.remove(); mapRef.current = null; };
  }, []);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    const container = mapContainerRef.current;
    switch (activeLayer) {
      case 'NDVI Health': container.style.filter = 'saturate(2.2) contrast(1.1) hue-rotate(-15deg)'; break;
      case 'Soil Moisture Heatmap': container.style.filter = 'saturate(1.8) hue-rotate(155deg) brightness(0.9)'; break;
      case 'Thermal Irradiance': container.style.filter = 'saturate(3) contrast(1.4) hue-rotate(-190deg) brightness(0.6)'; break;
      default: container.style.filter = 'grayscale(10%) brightness(95%) contrast(105%)';
    }
  }, [activeLayer]);

  const handleLocate = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords;
        if (mapRef.current) {
          mapRef.current.setView([latitude, longitude], 15);
        }
      });
    }
  };

  const handleAnalyze = async (customIdx?: CustomIndex, weatherKey?: string) => {
    if (!drawItemsRef.current || drawItemsRef.current.getLayers().length === 0) return;
    
    setLoading(true);
    setError(null);
    
    const layers = drawItemsRef.current.getLayers();
    const layer = layers[0];
    
    let geometryDescription = "";
    if (layer instanceof L.Circle) {
      const center = layer.getLatLng();
      const radius = layer.getRadius();
      geometryDescription = `Circle centered at ${center.lat}, ${center.lng} with radius ${radius}m. Area: ${aoiStats?.hectares} (${aoiStats?.acres}).`;
    } else {
      geometryDescription = `Polygon AOI. Area: ${aoiStats?.hectares} (${aoiStats?.acres}). GeoJSON: ${JSON.stringify(layer.toGeoJSON())}`;
    }

    try {
      const data = await analyzeRegion(geometryDescription, monthsBack, customIdx, weatherKey);
      setAnalysisData(data);
    } catch (err: any) {
      setError(err.message || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-screen bg-slate-950 overflow-hidden text-slate-200">
      <Sidebar 
        onAnalyze={handleAnalyze} 
        isLoading={loading} 
        aoiActive={aoiActive}
        activeLayer={activeLayer}
        onLayerChange={setActiveLayer}
        onExport={() => {}} 
        aoiStats={aoiStats}
        onOpenDeck={() => setShowPresentation(true)}
      />

      <div className="flex-1 relative flex flex-col">
        <div ref={mapContainerRef} className="flex-1 transition-all duration-700" />
        
        {/* Locate Me */}
        <button 
          onClick={handleLocate}
          className="absolute top-20 right-3 z-10 p-2 bg-slate-900 border border-slate-700 rounded shadow-lg hover:bg-slate-800 text-emerald-500 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
        </button>

        {/* Temporal Slider */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 w-full max-w-md px-6">
          <div className="bg-slate-900/90 backdrop-blur-xl p-5 rounded-3xl border border-slate-700/50 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Time Window</span>
              <span className="text-emerald-400 font-mono text-xs">-{monthsBack} Months</span>
            </div>
            <input 
              type="range" min="1" max="36" value={monthsBack}
              onChange={(e) => setMonthsBack(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
        </div>

        {/* Live Land HUD */}
        {aoiActive && (
          <div className="absolute top-6 left-6 z-10 animate-in fade-in slide-in-from-left-4 duration-500">
            <div className="bg-slate-900/90 backdrop-blur-md px-5 py-4 rounded-2xl border border-emerald-500/30 shadow-2xl min-w-[240px]">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Land Measurement</span>
                </div>
                <div className="text-[9px] font-mono text-slate-500">REAL-TIME</div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Hectares</span>
                  <span className="text-lg font-mono text-white leading-none">{aoiStats?.hectares.split(' ')[0]} <span className="text-[10px] text-slate-600">ha</span></span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Acres</span>
                  <span className="text-lg font-mono text-emerald-400 leading-none">{aoiStats?.acres.split(' ')[0]} <span className="text-[10px] text-emerald-500/40">ac</span></span>
                </div>
                <div className="flex justify-between items-end border-t border-slate-800 pt-2">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Total Area</span>
                  <span className="text-xs font-mono text-slate-400">{aoiStats?.sqMeters}</span>
                </div>
                {aoiStats?.radius && (
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] text-slate-500 uppercase font-bold">Radius</span>
                    <span className="text-xs font-mono text-slate-400">{aoiStats.radius}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl z-50 flex items-center justify-center">
            <div className="flex flex-col items-center gap-8 text-center px-10">
              <div className="relative">
                <div className="w-24 h-24 border-2 border-emerald-500/10 rounded-full"></div>
                <div className="absolute inset-0 w-24 h-24 border-t-2 border-emerald-500 rounded-full animate-spin"></div>
              </div>
              <div className="space-y-3">
                <h3 className="text-white font-bold tracking-[0.3em] uppercase text-lg">Processing Band Data</h3>
                <p className="text-emerald-500/60 text-xs font-mono animate-pulse">Calculating Multi-Spectral Tensors...</p>
              </div>
            </div>
          </div>
        )}

        {analysisData && <AnalysisDisplay data={analysisData} onClose={() => setAnalysisData(null)} />}
        {showPresentation && <Presentation onClose={() => setShowPresentation(false)} />}
        
        {error && (
          <div className="absolute top-10 right-1/2 translate-x-1/2 bg-rose-500 text-white px-6 py-3 rounded-2xl shadow-2xl text-xs z-50 font-bold flex items-center gap-3">
            {error}
            <button onClick={() => setError(null)}>✕</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
