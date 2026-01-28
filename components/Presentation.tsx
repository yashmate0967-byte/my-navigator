
import React, { useState, useEffect } from 'react';

// Declare global PptxGenJS from the script tag
declare const PptxGenJS: any;

interface PresentationProps {
  onClose: () => void;
}

const Presentation: React.FC<PresentationProps> = ({ onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const teamMembers = [
    { name: "Krisnaraj Kadu", role: "Project Lead & Integration Manager" },
    { name: "Yash Mate", role: "Frontend Developer (UI/UX & Maps)" },
    { name: "Sumit Mate", role: "Backend Developer (APIs & Database)" },
    { name: "Vaibhav Patil", role: "AI & Data Engineer (Satellite & Weather)" },
    { name: "Manish Shelke", role: "Documentation & Research Lead" }
  ];

  const handleExportPPTX = () => {
    const pptx = new PptxGenJS();
    
    // Configure for standard widescreen layout compatible with Google Slides/Chrome
    pptx.layout = 'LAYOUT_16x9';

    // Define the theme colors (Standard Hex for compatibility)
    const BG_COLOR = '0F172A';
    const ACCENT_COLOR = '10B981';
    const TEXT_COLOR = 'F8FAFC';
    const SECONDARY_TEXT = '94A3B8';

    // 1. Title Slide
    let slide = pptx.addSlide();
    slide.background = { fill: BG_COLOR };
    slide.addText("Team GeoGrowth", { x: 1, y: 1.5, w: 8, fontSize: 48, bold: true, color: TEXT_COLOR, align: 'center', fontFace: 'Arial' });
    slide.addText("Satellite Data Integration & Spectral Analysis Platform", { x: 1, y: 2.5, w: 8, fontSize: 20, color: ACCENT_COLOR, align: 'center', italic: true });
    slide.addText("Project Dossier 2025", { x: 1, y: 4.5, w: 8, fontSize: 14, color: SECONDARY_TEXT, align: 'center' });

    // 2. Team Member Details
    slide = pptx.addSlide();
    slide.background = { fill: BG_COLOR };
    slide.addText("PROJECT TEAM", { x: 0.5, y: 0.5, w: 9, fontSize: 24, bold: true, color: TEXT_COLOR });
    teamMembers.forEach((m, i) => {
      slide.addText(`${m.name}`, { x: 1, y: 1.5 + (i * 0.8), w: 3, fontSize: 18, bold: true, color: ACCENT_COLOR });
      slide.addText(`${m.role}`, { x: 4, y: 1.5 + (i * 0.8), w: 5, fontSize: 16, color: TEXT_COLOR });
    });

    // 3. Roles Summary Table
    slide = pptx.addSlide();
    slide.background = { fill: BG_COLOR };
    slide.addText("ROLES & RESPONSIBILITIES", { x: 0.5, y: 0.5, w: 9, fontSize: 24, bold: true, color: TEXT_COLOR });
    const tableData = [
      [{ text: 'Role', options: { bold: true, fill: '1E293B', color: ACCENT_COLOR, align: 'center' } }, { text: 'Key Skills', options: { bold: true, fill: '1E293B', color: ACCENT_COLOR, align: 'center' } }, { text: 'Tools', options: { bold: true, fill: '1E293B', color: ACCENT_COLOR, align: 'center' } }],
      ['Project Lead', 'Architecture, Git, Coordination', 'GitHub, Google Docs, PPT'],
      ['Frontend', 'HTML, JS, UI/UX, Leaflet', 'Leaflet.js, React, Chart.js'],
      ['Backend', 'Python, REST APIs, Databases', 'FastAPI, PostgreSQL, Postman'],
      ['AI/Data Eng', 'Remote Sensing, NDVI, GEE', 'Python, Google Earth Engine'],
      ['Doc & Research', 'Technical Writing, SDG Review', 'MS Word, Lucidchart']
    ];
    slide.addTable(tableData, { x: 0.5, y: 1.2, w: 9, h: 3.5, border: { color: '334155' }, color: TEXT_COLOR, fontSize: 12, valign: 'middle' });
    slide.addText("The project responsibilities were distributed among team members based on their technical expertise, ensuring efficient development and integration of system components.", { x: 0.5, y: 5.0, w: 9, fontSize: 12, italic: true, color: SECONDARY_TEXT, align: 'center' });

    // 4. Problem Statement
    slide = pptx.addSlide();
    slide.background = { fill: BG_COLOR };
    slide.addText("THE CHALLENGE", { x: 0.5, y: 0.5, w: 9, fontSize: 24, bold: true, color: TEXT_COLOR });
    slide.addShape(pptx.ShapeType.rect, { x: 0.5, y: 1.5, w: 4.2, h: 3, fill: { color: '1E293B' } });
    slide.addText("Problem Definition:\nLack of real-time biochemical land insights for small-scale agronomists leads to $1.2B in global yield losses annually.", { x: 0.7, y: 1.7, w: 3.8, fontSize: 16, color: TEXT_COLOR });
    slide.addShape(pptx.ShapeType.rect, { x: 5.3, y: 1.5, w: 4.2, h: 3, fill: { color: '064E3B' } });
    slide.addText("Relevance:\nEmpowering stakeholders with spectral intelligence guarantees data-driven crop security and nutrient management.", { x: 5.5, y: 1.7, w: 3.8, fontSize: 16, color: TEXT_COLOR });

    // 5. Tech Stack
    slide = pptx.addSlide();
    slide.background = { fill: BG_COLOR };
    slide.addText("TECHNOLOGY STACK", { x: 0.5, y: 0.5, w: 9, fontSize: 24, bold: true, color: TEXT_COLOR });
    const techs = [
      "• Frontend: React 19, Tailwind CSS, Leaflet.js",
      "• Backend: Python Simulation Models",
      "• AI: Gemini 3 Flash Spectral Logic",
      "• Data Viz: Recharts (Dynamic SVG Rendering)",
      "• Export: PptxGenJS Integration"
    ];
    slide.addText(techs.join('\n\n'), { x: 1, y: 1.5, w: 8, fontSize: 18, color: TEXT_COLOR });

    // 6. Ideation & Brainstorming
    slide = pptx.addSlide();
    slide.background = { fill: BG_COLOR };
    slide.addText("IDEATION LAB", { x: 0.5, y: 0.5, w: 9, fontSize: 24, bold: true, color: TEXT_COLOR });
    slide.addText("Solutions Explored:", { x: 0.5, y: 1.5, w: 4, fontSize: 18, bold: true, color: ACCENT_COLOR });
    slide.addText("1. IoT Sensor Networks\n2. Drone Mapping\n3. Satellite Spectral AI", { x: 0.5, y: 2.2, w: 4, fontSize: 16, color: TEXT_COLOR });
    slide.addText("Winning Solution:", { x: 5, y: 1.5, w: 4, fontSize: 18, bold: true, color: ACCENT_COLOR });
    slide.addText("Satellite AI provides the best balance of cost-efficiency and global scalability without physical hardware dependencies.", { x: 5, y: 2.2, w: 4, fontSize: 16, color: SECONDARY_TEXT });

    // 7. 5W1H Analysis
    slide = pptx.addSlide();
    slide.background = { fill: BG_COLOR };
    slide.addText("5W1H STRATEGIC FRAMEWORK", { x: 0.5, y: 0.5, w: 9, fontSize: 24, bold: true, color: TEXT_COLOR });
    const framework = [
      "Who: Modern Agronomists",
      "What: High-Fidelity Spectral Data",
      "Where: Global Agricultural Zones",
      "When: Real-time Seasonal Cycles",
      "Why: Soil Depletion Prevention",
      "How: AI-driven Satellite Inversion"
    ];
    slide.addText(framework.join('\n\n'), { x: 1, y: 1.5, w: 8, fontSize: 16, color: TEXT_COLOR, bullet: true });

    // 8. Thank You Slide
    slide = pptx.addSlide();
    slide.background = { fill: BG_COLOR };
    slide.addText("THANK YOU", { x: 1, y: 2.5, w: 8, fontSize: 64, bold: true, color: ACCENT_COLOR, align: 'center' });
    slide.addText("Any Questions?", { x: 1, y: 4, w: 8, fontSize: 24, color: TEXT_COLOR, align: 'center' });
    slide.addText("Team GeoGrowth | 2025", { x: 1, y: 5, w: 8, fontSize: 14, color: SECONDARY_TEXT, align: 'center' });

    // Export with a clean filename
    pptx.writeFile({ fileName: 'GeoGrowth_Satellite_Analyst_Report.pptx' });
  };

  const slides = [
    // Slide 1: Team Introduction
    <div className="flex flex-col items-center justify-center h-full text-center space-y-8 p-12">
      <div className="w-20 h-20 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-2xl animate-pulse">
        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
      </div>
      <div className="space-y-4">
        <h1 className="text-6xl font-black tracking-tighter text-white uppercase">Team GeoGrowth</h1>
        <p className="text-xl text-emerald-400 font-mono tracking-widest">Project: Satellite Analyst</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-5xl">
        {teamMembers.map((member, i) => (
          <div key={i} className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 text-left">
            <p className="text-emerald-500 text-[10px] uppercase font-bold tracking-widest mb-1">{member.role}</p>
            <p className="text-white font-bold text-sm">{member.name}</p>
          </div>
        ))}
      </div>
    </div>,

    // Slide 2: Team Roles Summary Table
    <div className="h-full flex flex-col justify-center max-w-5xl mx-auto space-y-8">
      <h2 className="text-4xl font-bold text-white uppercase tracking-tight">Project Responsibilities</h2>
      <div className="overflow-hidden border border-slate-800 rounded-3xl shadow-2xl">
        <table className="w-full text-left border-collapse bg-slate-900/40">
          <thead>
            <tr className="bg-slate-950/50 text-emerald-500 uppercase text-[10px] font-bold tracking-widest">
              <th className="p-4 border-b border-slate-800">Role</th>
              <th className="p-4 border-b border-slate-800">Key Skills</th>
              <th className="p-4 border-b border-slate-800">Tools</th>
            </tr>
          </thead>
          <tbody className="text-sm text-slate-300">
            <tr><td className="p-4 border-b border-slate-800 font-bold">Project Lead</td><td className="p-4 border-b border-slate-800">Architecture, Git</td><td className="p-4 border-b border-slate-800">GitHub, Draw.io</td></tr>
            <tr><td className="p-4 border-b border-slate-800 font-bold">Frontend</td><td className="p-4 border-b border-slate-800">HTML, JS, UI</td><td className="p-4 border-b border-slate-800">Leaflet, Chart.js</td></tr>
            <tr><td className="p-4 border-b border-slate-800 font-bold">Backend</td><td className="p-4 border-b border-slate-800">Python, APIs</td><td className="p-4 border-b border-slate-800">Flask, PostgreSQL</td></tr>
            <tr><td className="p-4 border-b border-slate-800 font-bold">AI/Data</td><td className="p-4 border-b border-slate-800">NDVI, GEE</td><td className="p-4 border-b border-slate-800">Python, GEE</td></tr>
            <tr><td className="p-4 border-b border-slate-800 font-bold">Documentation</td><td className="p-4 border-b border-slate-800">Writing, Research</td><td className="p-4 border-b border-slate-800">Word, PPT</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-slate-500 italic text-xs text-center px-12 leading-relaxed">
        “The project responsibilities were distributed among team members based on their technical expertise, ensuring efficient development and integration of system components.”
      </p>
    </div>,

    // Slide 3: Problem Statement
    <div className="h-full flex flex-col justify-center max-w-4xl mx-auto space-y-12">
      <div className="space-y-4 text-center md:text-left">
        <span className="text-emerald-500 font-mono font-bold tracking-widest uppercase text-sm">The Challenge</span>
        <h2 className="text-5xl font-bold text-white tracking-tight leading-tight">The Precision Agriculture Information Gap</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-900/40 p-8 rounded-[40px] border border-slate-800 group hover:border-emerald-500/30 transition-all">
          <h3 className="text-xl font-bold text-white mb-4">Problem Definition</h3>
          <p className="text-slate-400 leading-relaxed text-lg">
            Small to medium-scale agronomists lack high-fidelity, real-time biochemical land insights, relying on expensive, delayed manual soil sampling.
          </p>
        </div>
        <div className="bg-emerald-500/5 p-8 rounded-[40px] border border-emerald-500/20 group hover:bg-emerald-500/10 transition-all">
          <h3 className="text-xl font-bold text-emerald-400 mb-4">Impact & Relevance</h3>
          <p className="text-slate-300 leading-relaxed text-lg">
            Solving this prevents $1.2B in annual crop yield loss due to undetected soil stress and nutrient depletion across global agricultural zones.
          </p>
        </div>
      </div>
    </div>,

    // Slide 4: Tentative Sketch
    <div className="h-full flex flex-col items-center justify-center space-y-8">
      <h2 className="text-4xl font-bold text-white uppercase tracking-widest">Project Blueprint</h2>
      <div className="relative w-full max-w-3xl h-96 border-2 border-dashed border-slate-800 rounded-[60px] flex items-center justify-center bg-slate-900/20 overflow-hidden shadow-2xl">
        <div className="absolute top-10 left-10 w-24 h-24 bg-slate-800 rounded-xl flex items-center justify-center text-slate-600 font-bold text-xs">MAP UI</div>
        <div className="absolute top-10 right-10 w-44 h-64 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500 font-bold text-xs">AI DOSSIER</div>
        <div className="absolute bottom-10 left-10 w-64 h-24 bg-slate-800/50 rounded-xl flex items-center justify-center text-slate-600 font-bold text-xs">TEMPORAL CONTROLS</div>
        <div className="w-32 h-32 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold shadow-[0_0_60px_rgba(79,70,229,0.3)] z-10 text-xs text-center p-4">GEMINI 3 CORE</div>
        <svg className="absolute inset-0 w-full h-full text-slate-700/50 pointer-events-none" viewBox="0 0 800 400">
           <path d="M400 200 L120 100" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
           <path d="M400 200 L620 100" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
           <path d="M400 200 L210 300" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
        </svg>
      </div>
      <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest">Architecture: Edge Detection -> Gemini Synthesis -> SVG Rendering</p>
    </div>,

    // Slide 5: Technology Stack
    <div className="h-full flex flex-col justify-center max-w-5xl mx-auto p-4">
      <h2 className="text-4xl font-bold text-white mb-10 flex items-center gap-4">
        <div className="w-1.5 h-10 bg-emerald-500 rounded-full" />
        Technology Stack
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          { title: 'Frontend', tech: 'React 19 & Tailwind', reason: 'High-performance UI & atomic styling.' },
          { title: 'AI Engine', tech: 'Gemini 3 Flash', reason: 'Multi-spectral simulation logic.' },
          { title: 'Geospatial', tech: 'Leaflet.js', reason: 'Industry standard map rendering.' },
          { title: 'Charts', tech: 'Recharts', reason: 'Professional data visualizations.' },
          { title: 'API Stack', tech: 'GenAI SDK', reason: 'Native low-latency communication.' },
          { title: 'PPT Engine', tech: 'PptxGenJS', reason: 'Client-side report generation.' }
        ].map((item, i) => (
          <div key={i} className="p-5 bg-slate-900/50 border border-slate-800 rounded-3xl group hover:border-emerald-500/30 transition-all shadow-xl">
            <h4 className="text-emerald-500 font-bold text-[9px] uppercase tracking-widest mb-1">{item.title}</h4>
            <p className="text-white font-bold text-base mb-2 tracking-tight">{item.tech}</p>
            <p className="text-slate-500 text-[11px] leading-relaxed line-clamp-2">{item.reason}</p>
          </div>
        ))}
      </div>
    </div>,

    // Slide 6: 5W1H Framework
    <div className="h-full flex flex-col justify-center max-w-4xl mx-auto space-y-12">
      <h2 className="text-4xl font-bold text-white uppercase tracking-tighter">Strategic Insights (5W1H)</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/40 p-8 rounded-3xl border border-slate-800">
          <h3 className="text-emerald-500 font-bold uppercase text-xs tracking-widest mb-4">Core Principles</h3>
          <ul className="text-xs text-slate-300 space-y-3">
            <li><span className="text-white font-bold uppercase">Who:</span> Precision agronomists and land stakeholders.</li>
            <li><span className="text-white font-bold uppercase">What:</span> Accessible, high-fidelity land biochemical intel.</li>
            <li><span className="text-white font-bold uppercase">Where:</span> Global agricultural AOI via satellite.</li>
          </ul>
        </div>
        <div className="bg-slate-900/40 p-8 rounded-3xl border border-slate-800">
          <h3 className="text-emerald-500 font-bold uppercase text-xs tracking-widest mb-4">Implementation</h3>
          <ul className="text-xs text-slate-300 space-y-3">
            <li><span className="text-white font-bold uppercase">When:</span> During critical planting & growth cycles.</li>
            <li><span className="text-white font-bold uppercase">Why:</span> Optimize resources & guarantee food security.</li>
            <li><span className="text-white font-bold uppercase">How:</span> Multi-spectral simulation via Gemini 3 AI.</li>
          </ul>
        </div>
      </div>
    </div>,

    // Slide 7: Thank You
    <div className="flex flex-col items-center justify-center h-full text-center space-y-12 animate-in fade-in zoom-in duration-700">
      <div className="space-y-4">
        <h1 className="text-9xl font-black text-white tracking-tighter uppercase leading-none">THANK YOU</h1>
        <p className="text-2xl text-emerald-500 font-bold tracking-[0.5em] uppercase">Any Questions?</p>
      </div>
      <div className="mt-20 pt-10 border-t border-slate-800 w-full max-w-md">
        <p className="text-slate-500 font-mono text-sm">Presented by Team GeoGrowth</p>
        <button onClick={onClose} className="mt-8 px-12 py-5 bg-emerald-600 rounded-2xl text-white font-bold hover:bg-emerald-500 transition-all shadow-2xl uppercase tracking-widest text-xs">Return to Platform</button>
      </div>
    </div>
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setCurrentSlide(prev => Math.min(prev + 1, slides.length - 1));
      if (e.key === 'ArrowLeft') setCurrentSlide(prev => Math.max(prev - 1, 0));
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, slides.length]);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-12 overflow-hidden font-sans">
      <div className="absolute top-10 left-10 z-10 flex gap-4">
        <button 
          onClick={handleExportPPTX}
          className="flex items-center gap-2 px-6 py-2 bg-indigo-600/20 border border-indigo-500/30 rounded-full text-indigo-400 text-xs font-bold hover:bg-indigo-600/40 transition-all uppercase tracking-widest"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20M13,13V18H15V13H13M10,13V18H12V13H10M7,13V18H9V13H7Z" /></svg>
          Download Report (.PPTX)
        </button>
      </div>

      <div className="absolute top-10 right-10 z-10">
        <button onClick={onClose} className="p-2 text-slate-500 hover:text-white transition-colors bg-slate-900 rounded-full border border-slate-800">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="w-full h-full relative transition-all duration-700 ease-in-out flex items-center justify-center">
        {slides[currentSlide]}
      </div>

      <div className="absolute bottom-10 w-full px-20 flex justify-between items-center text-slate-500">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div key={i} className={`h-1.5 transition-all duration-300 rounded-full ${i === currentSlide ? 'w-10 bg-emerald-500' : 'w-2 bg-slate-800'}`} />
          ))}
        </div>
        <div className="flex items-center gap-6 font-mono text-[10px] tracking-widest">
          <button onClick={() => setCurrentSlide(prev => Math.max(prev - 1, 0))} className="hover:text-white transition-colors disabled:opacity-30" disabled={currentSlide === 0}>PREVIOUS</button>
          <span className="text-white font-bold">{currentSlide + 1} / {slides.length}</span>
          <button onClick={() => setCurrentSlide(prev => Math.min(prev + 1, slides.length - 1))} className="hover:text-white transition-colors disabled:opacity-30" disabled={currentSlide === slides.length - 1}>NEXT</button>
        </div>
      </div>
    </div>
  );
};

export default Presentation;
