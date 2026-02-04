import React, { useState, useMemo } from 'react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import { generateDAX } from './utils/daxGenerator';
import { GlobalConfig, CardConfig, ViewportMode } from './types';
import { Code, Eye, Copy, Check, Monitor, Smartphone, Tablet } from 'lucide-react';

const App: React.FC = () => {
  // Initial State with new defaults
  const [globalConfig, setGlobalConfig] = useState<GlobalConfig>({
    columns: 3,
    gap: 15,
    padding: 20,
    
    // Colors
    primaryColor: '#4f46e5', // Indigo
    cardBackgroundColor: '#ffffff',
    textColorTitle: '#86868B',
    textColorValue: '#1D1D1F',
    textColorSub: '#6B7280',
    positiveColor: '#059669',
    negativeColor: '#DC2626',
    neutralColor: '#4B5563',

    // Interactivity
    animation: 'fadeInUp',
    animationDuration: 0.6,
    hoverEffect: 'lift',

    borderRadius: 16,
    
    // Layout
    cardMinHeight: 140,
    fontSizeTitle: 12,
    fontSizeValue: 28,
    fontSizeSub: 12,
    fontWeightTitle: 700,
    fontWeightValue: 700,
  });

  const [cards, setCards] = useState<CardConfig[]>([
    {
      id: '1',
      title: 'Total Revenue',
      measurePlaceholder: 'FORMAT([Total Revenue], "R$ #,##0.00")',
      targetMeasurePlaceholder: 'SELECTEDVALUE(Metas[Receita])',
      
      subLabel: 'vs Last Month',
      trend: 'up',
      trendValue: '+12%',
      trendLogic: 'DIVIDE([Receita] - [Receita LM], [Receita LM]) > 0',

      showSecondary: true,
      subLabel2: 'vs Last Year',
      trend2: 'down',
      trendValue2: '-5%',
      trendLogic2: 'DIVIDE([Receita] - [Receita LY], [Receita LY]) > 0',

      value: 'R$ 1.2M',
      type: 'progress',
      progressValue: 75,
      icon: 'database',
      isOpen: true
    },
    {
      id: '2',
      title: 'Active Contracts',
      measurePlaceholder: 'FORMAT([Active Contracts], "#,##0")',
      targetMeasurePlaceholder: '',
      
      subLabel: 'Currently',
      trend: 'neutral',
      trendValue: '0%',
      trendLogic: 'TRUE()',

      showSecondary: false,
      subLabel2: '',
      trend2: 'none',
      trendValue2: '',
      trendLogic2: '',

      value: '142',
      type: 'simple',
      progressValue: 0,
      icon: 'server',
      isOpen: false
    },
    {
      id: '3',
      title: 'CSAT Score',
      measurePlaceholder: 'FORMAT([CSAT Score], "0%")',
      targetMeasurePlaceholder: '1',

      subLabel: 'Survey Result',
      trend: 'up',
      trendValue: '+2%',
      trendLogic: '[CSAT Score] >= 0.9',

      showSecondary: false,
      subLabel2: '',
      trend2: 'none',
      trendValue2: '',
      trendLogic2: '',

      value: '94%',
      type: 'ring',
      progressValue: 94,
      icon: 'activity',
      isOpen: false
    }
  ]);

  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [copied, setCopied] = useState(false);

  const daxCode = useMemo(() => generateDAX(globalConfig, cards), [globalConfig, cards]);

  const handleCopy = () => {
    navigator.clipboard.writeText(daxCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-50 font-sans text-gray-900">
      
      {/* Sidebar Editor (Left) */}
      <div className="w-[400px] border-r border-gray-200 bg-white flex flex-col z-20 shadow-xl">
        <div className="p-4 border-b border-gray-100 flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-200">
            DAX
          </div>
          <div>
            <h1 className="text-sm font-bold text-gray-900 leading-tight">HTML Card Generator</h1>
            <p className="text-[10px] text-gray-400 font-medium">Power BI HTML Content Visual</p>
          </div>
        </div>
        <div className="flex-1 overflow-hidden">
          <Editor 
            globalConfig={globalConfig}
            setGlobalConfig={setGlobalConfig}
            cards={cards}
            setCards={setCards}
          />
        </div>
      </div>

      {/* Main Content Area (Right) */}
      <div className="flex-1 flex flex-col relative bg-gray-100">
        
        {/* Toolbar */}
        <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm z-10">
           {/* View Mode Switcher */}
           <div className="flex bg-gray-100 p-1 rounded-lg border border-gray-200">
             <button 
               onClick={() => setViewMode('preview')}
               className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wide transition-all ${viewMode === 'preview' ? 'bg-white text-indigo-600 shadow-sm border border-gray-100' : 'text-gray-500 hover:text-gray-700'}`}
             >
               <Eye size={14} /> Preview
             </button>
             <button 
               onClick={() => setViewMode('code')}
               className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wide transition-all ${viewMode === 'code' ? 'bg-white text-indigo-600 shadow-sm border border-gray-100' : 'text-gray-500 hover:text-gray-700'}`}
             >
               <Code size={14} /> Code
             </button>
           </div>
           
           {/* Viewport Switcher (Only in Preview) */}
           {viewMode === 'preview' && (
             <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg border border-gray-200">
                <button 
                  onClick={() => setViewport('mobile')} 
                  className={`p-1.5 rounded ${viewport === 'mobile' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                  title="Mobile (375px)"
                >
                    <Smartphone size={16} />
                </button>
                <button 
                  onClick={() => setViewport('tablet')} 
                  className={`p-1.5 rounded ${viewport === 'tablet' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                  title="Tablet (768px)"
                >
                    <Tablet size={16} />
                </button>
                <button 
                  onClick={() => setViewport('desktop')} 
                  className={`p-1.5 rounded ${viewport === 'desktop' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                  title="Desktop (100%)"
                >
                    <Monitor size={16} />
                </button>
             </div>
           )}
           
           {viewMode === 'code' && (
             <button 
               onClick={handleCopy}
               className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide text-white transition-all shadow-lg shadow-indigo-200 ${copied ? 'bg-green-500 scale-105' : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-0.5'}`}
             >
               {copied ? <Check size={16} /> : <Copy size={16} />}
               {copied ? 'Copied' : 'Copy'}
             </button>
           )}
        </div>

        {/* Viewport */}
        <div className="flex-1 overflow-hidden relative">
          {viewMode === 'preview' ? (
            <Preview global={globalConfig} cards={cards} viewport={viewport} />
          ) : (
            <div className="w-full h-full bg-[#1e1e1e] p-8 overflow-auto">
              <pre className="font-mono text-xs text-gray-300 leading-relaxed whitespace-pre-wrap selection:bg-indigo-500 selection:text-white">
                {daxCode}
              </pre>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default App;