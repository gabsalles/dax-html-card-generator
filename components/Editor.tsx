import React, { useState, useRef } from 'react';
import { CardConfig, GlobalConfig, CardType, HoverEffect } from '../types';
import { Trash2, Plus, GripVertical, BarChart, PieChart, Square, Type, Palette, Layout, Settings, ChevronDown, ChevronRight, Wand2, MousePointer2, Play, Download, Upload, RotateCcw } from 'lucide-react';
import { iconPaths } from '../utils/icons';

interface EditorProps {
  globalConfig: GlobalConfig;
  setGlobalConfig: React.Dispatch<React.SetStateAction<GlobalConfig>>;
  cards: CardConfig[];
  setCards: React.Dispatch<React.SetStateAction<CardConfig[]>>;
}

const Editor: React.FC<EditorProps> = ({ globalConfig, setGlobalConfig, cards, setCards }) => {
  const [activeTab, setActiveTab] = useState<'layout' | 'style' | 'colors' | 'interactive'>('layout');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // UX: Accordion Logic
  const toggleCard = (id: string) => {
    setCards(cards.map(c => ({
        ...c,
        isOpen: c.id === id ? !c.isOpen : false 
    })));
  };

  const addCard = () => {
    const newCard: CardConfig = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'New Metric',
      measurePlaceholder: 'SELECTEDVALUE(...)',
      targetMeasurePlaceholder: '1',
      subLabel: 'vs LM',
      trend: 'neutral',
      trendValue: '0%',
      trendLogic: 'TRUE()',
      showSecondary: false,
      subLabel2: '',
      trend2: 'none',
      trendValue2: '',
      trendLogic2: '',
      value: '100',
      type: 'simple',
      progressValue: 50,
      icon: 'circle',
      isOpen: true 
    };
    setCards([...cards, newCard]);
  };

  const removeCard = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCards(cards.filter(c => c.id !== id));
  };

  const updateCard = (id: string, field: keyof CardConfig, value: any) => {
    setCards(cards.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  // UX: Quick Themes & Templates
  const applyPreset = (preset: string) => {
      if (preset === 'minimal') {
          setGlobalConfig(prev => ({ 
              ...prev, 
              cardBackgroundColor: '#ffffff', 
              textColorTitle: '#9ca3af', 
              textColorValue: '#111827', 
              textColorSub: '#6b7280', 
              primaryColor: '#111827',
              borderRadius: 4,
              hoverEffect: 'border',
              animation: 'fadeInUp'
          }));
      } else if (preset === 'neon') {
          setGlobalConfig(prev => ({ 
              ...prev, 
              cardBackgroundColor: '#171717', 
              textColorTitle: '#a3a3a3', 
              textColorValue: '#f5f5f5', 
              textColorSub: '#737373', 
              primaryColor: '#22c55e',
              positiveColor: '#22c55e',
              negativeColor: '#ef4444',
              borderRadius: 12,
              hoverEffect: 'glow',
              animation: 'popIn'
          }));
      } else if (preset === 'corporate') {
          setGlobalConfig(prev => ({ 
              ...prev, 
              cardBackgroundColor: '#ffffff', 
              textColorTitle: '#64748b', 
              textColorValue: '#0f172a', 
              textColorSub: '#475569', 
              primaryColor: '#0369a1',
              borderRadius: 8,
              hoverEffect: 'lift',
              animation: 'fadeInUp'
          }));
      }
  };

  // UX: Export/Import
  const handleExport = () => {
    const data = JSON.stringify({ globalConfig, cards }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dax-cards-config.json';
    a.click();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const json = JSON.parse(event.target?.result as string);
          if (json.globalConfig && json.cards) {
            setGlobalConfig(json.globalConfig);
            setCards(json.cards);
          }
        } catch (err) {
          alert('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-gray-50">
      
      {/* Utilities Bar */}
      <div className="px-4 py-2 bg-gray-100 border-b border-gray-200 flex justify-between items-center">
         <div className="flex gap-1">
             <button onClick={handleExport} className="p-1.5 hover:bg-white rounded text-gray-500" title="Export JSON"><Download size={14}/></button>
             <button onClick={() => fileInputRef.current?.click()} className="p-1.5 hover:bg-white rounded text-gray-500" title="Import JSON"><Upload size={14}/></button>
             <input type="file" ref={fileInputRef} onChange={handleImport} className="hidden" accept=".json" />
         </div>
         <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold text-gray-400">Presets:</span>
            <button onClick={() => applyPreset('minimal')} className="w-4 h-4 rounded-full bg-white border border-gray-300 shadow-sm" title="Minimalist"></button>
            <button onClick={() => applyPreset('corporate')} className="w-4 h-4 rounded-full bg-blue-700 shadow-sm" title="Corporate"></button>
            <button onClick={() => applyPreset('neon')} className="w-4 h-4 rounded-full bg-neutral-900 border border-green-500 shadow-sm" title="Neon Dark"></button>
         </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 bg-white px-2 pt-2">
        {[
          { id: 'layout', icon: Layout, label: 'Layout' },
          { id: 'style', icon: Type, label: 'Type' },
          { id: 'colors', icon: Palette, label: 'Colors' },
          { id: 'interactive', icon: MousePointer2, label: 'Actions' },
        ].map((tab) => (
            <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-3 py-2 text-[10px] font-bold uppercase tracking-wider rounded-t-lg transition-colors ${activeTab === tab.id ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600' : 'text-gray-400 hover:text-gray-700'}`}
            >
              <tab.icon size={12} /> {tab.label}
            </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        
        {/* Global Settings Panels */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm animate-fadeIn">
          
          {activeTab === 'layout' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="lbl">Columns</label>
                <input type="number" value={globalConfig.columns} onChange={(e) => setGlobalConfig({...globalConfig, columns: Number(e.target.value)})} className="input-field" />
              </div>
              <div>
                <label className="lbl">Gap (px)</label>
                <input type="number" value={globalConfig.gap} onChange={(e) => setGlobalConfig({...globalConfig, gap: Number(e.target.value)})} className="input-field" />
              </div>
              <div>
                <label className="lbl">Min Height (px)</label>
                <input type="number" value={globalConfig.cardMinHeight} onChange={(e) => setGlobalConfig({...globalConfig, cardMinHeight: Number(e.target.value)})} className="input-field" />
              </div>
              <div>
                <label className="lbl">Padding (px)</label>
                <input type="number" value={globalConfig.padding} onChange={(e) => setGlobalConfig({...globalConfig, padding: Number(e.target.value)})} className="input-field" />
              </div>
              <div>
                <label className="lbl">Radius (px)</label>
                <input type="number" value={globalConfig.borderRadius} onChange={(e) => setGlobalConfig({...globalConfig, borderRadius: Number(e.target.value)})} className="input-field" />
              </div>
            </div>
          )}

          {activeTab === 'style' && (
             <div className="space-y-4">
               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="lbl">Title Size</label>
                   <input type="number" value={globalConfig.fontSizeTitle} onChange={(e) => setGlobalConfig({...globalConfig, fontSizeTitle: Number(e.target.value)})} className="input-field" />
                 </div>
                 <div>
                   <label className="lbl">Title Weight</label>
                   <select value={globalConfig.fontWeightTitle} onChange={(e) => setGlobalConfig({...globalConfig, fontWeightTitle: Number(e.target.value)})} className="input-field">
                     <option value={400}>Regular</option>
                     <option value={600}>SemiBold</option>
                     <option value={700}>Bold</option>
                     <option value={800}>ExtraBold</option>
                   </select>
                 </div>
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="lbl">Value Size</label>
                   <input type="number" value={globalConfig.fontSizeValue} onChange={(e) => setGlobalConfig({...globalConfig, fontSizeValue: Number(e.target.value)})} className="input-field" />
                 </div>
                 <div>
                   <label className="lbl">Value Weight</label>
                   <select value={globalConfig.fontWeightValue} onChange={(e) => setGlobalConfig({...globalConfig, fontWeightValue: Number(e.target.value)})} className="input-field">
                     <option value={400}>Regular</option>
                     <option value={600}>SemiBold</option>
                     <option value={700}>Bold</option>
                     <option value={800}>ExtraBold</option>
                   </select>
                 </div>
               </div>
               <div>
                  <label className="lbl">Sub-label Size</label>
                  <input type="number" value={globalConfig.fontSizeSub} onChange={(e) => setGlobalConfig({...globalConfig, fontSizeSub: Number(e.target.value)})} className="input-field w-1/2" />
               </div>
             </div>
          )}

          {activeTab === 'colors' && (
             <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                   <ColorPicker label="Background" value={globalConfig.cardBackgroundColor} onChange={(v) => setGlobalConfig({...globalConfig, cardBackgroundColor: v})} />
                   <ColorPicker label="Accent" value={globalConfig.primaryColor} onChange={(v) => setGlobalConfig({...globalConfig, primaryColor: v})} />
                </div>
                <hr className="border-gray-100"/>
                <div className="grid grid-cols-3 gap-3">
                   <ColorPicker label="Title" value={globalConfig.textColorTitle} onChange={(v) => setGlobalConfig({...globalConfig, textColorTitle: v})} />
                   <ColorPicker label="Value" value={globalConfig.textColorValue} onChange={(v) => setGlobalConfig({...globalConfig, textColorValue: v})} />
                   <ColorPicker label="Sub" value={globalConfig.textColorSub} onChange={(v) => setGlobalConfig({...globalConfig, textColorSub: v})} />
                </div>
                <hr className="border-gray-100"/>
                <div className="grid grid-cols-3 gap-3">
                    <ColorPicker label="Pos" value={globalConfig.positiveColor} onChange={(v) => setGlobalConfig({...globalConfig, positiveColor: v})} />
                    <ColorPicker label="Neg" value={globalConfig.negativeColor} onChange={(v) => setGlobalConfig({...globalConfig, negativeColor: v})} />
                    <ColorPicker label="Neu" value={globalConfig.neutralColor} onChange={(v) => setGlobalConfig({...globalConfig, neutralColor: v})} />
                </div>
             </div>
          )}

          {activeTab === 'interactive' && (
             <div className="space-y-4">
               <div>
                  <label className="lbl flex items-center gap-2"><MousePointer2 size={12}/> Hover Effect</label>
                  <div className="grid grid-cols-3 gap-2 mt-1">
                      {['none', 'lift', 'scale', 'glow', 'border'].map(eff => (
                          <button
                            key={eff}
                            onClick={() => setGlobalConfig({...globalConfig, hoverEffect: eff as HoverEffect})}
                            className={`px-2 py-1.5 rounded text-[10px] font-bold uppercase border transition-all ${globalConfig.hoverEffect === eff ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'}`}
                          >
                             {eff}
                          </button>
                      ))}
                  </div>
               </div>
               
               <hr className="border-gray-100"/>

               <div>
                   <label className="lbl flex items-center gap-2"><Play size={12}/> Entrance Animation</label>
                   <select value={globalConfig.animation} onChange={(e) => setGlobalConfig({...globalConfig, animation: e.target.value as any})} className="input-field mt-1">
                      <option value="none">None</option>
                      <option value="fadeInUp">Fade In Up</option>
                      <option value="popIn">Pop In</option>
                      <option value="slideRight">Slide Right</option>
                   </select>
               </div>
               
               <div>
                  <label className="lbl">Duration: {globalConfig.animationDuration}s</label>
                  <input 
                    type="range" 
                    min="0.2" 
                    max="2.0" 
                    step="0.1" 
                    value={globalConfig.animationDuration} 
                    onChange={(e) => setGlobalConfig({...globalConfig, animationDuration: Number(e.target.value)})}
                    className="w-full mt-1 accent-indigo-600"
                  />
               </div>
             </div>
          )}
        </div>

        {/* Cards List Section - Accordion Style */}
        <div className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide flex items-center gap-2">
              <Settings size={14} className="text-indigo-600"/> Cards
            </h3>
            <button 
              onClick={addCard}
              className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 text-white text-xs font-semibold rounded-md hover:bg-indigo-700 transition-colors shadow-sm"
            >
              <Plus size={14} /> Add
            </button>
          </div>

          {cards.map((card, idx) => (
            <div key={card.id} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
              {/* Accordion Header */}
              <div 
                className="flex justify-between items-center p-3 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => toggleCard(card.id)}
              >
                <div className="flex items-center gap-2">
                    <div className="text-gray-400">
                        {card.isOpen ? <ChevronDown size={14}/> : <ChevronRight size={14}/>}
                    </div>
                    <span className="text-xs font-bold text-gray-700">#{idx + 1} {card.title}</span>
                </div>
                <div className="flex items-center gap-2">
                     <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500 uppercase">{card.type}</span>
                     <button onClick={(e) => removeCard(card.id, e)} className="text-gray-400 hover:text-red-500 p-1">
                        <Trash2 size={14} />
                     </button>
                </div>
              </div>

              {/* Accordion Content */}
              {card.isOpen && (
              <div className="p-3 border-t border-gray-100 bg-gray-50/50 space-y-4 animate-fadeIn">
                <div className="grid grid-cols-12 gap-3">
                  <div className="col-span-7">
                      <label className="lbl">Title</label>
                      <input 
                        type="text" 
                        value={card.title}
                        onChange={(e) => updateCard(card.id, 'title', e.target.value)}
                        className="input-field mt-1"
                      />
                  </div>
                  <div className="col-span-5">
                     <label className="lbl">Visual Type</label>
                     <div className="flex gap-1 mt-1 bg-white p-1 rounded border border-gray-200">
                        {(['simple', 'progress', 'ring'] as CardType[]).map(type => (
                          <button
                            key={type}
                            onClick={() => updateCard(card.id, 'type', type)}
                            className={`flex-1 flex justify-center py-1 rounded ${card.type === type ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-gray-400 hover:bg-gray-100'}`}
                            title={type}
                          >
                              {type === 'simple' && <Square size={14} />}
                              {type === 'progress' && <BarChart size={14} />}
                              {type === 'ring' && <PieChart size={14} />}
                          </button>
                        ))}
                     </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="lbl">Value Measure (DAX)</label>
                        <input 
                            type="text" 
                            value={card.measurePlaceholder}
                            onChange={(e) => updateCard(card.id, 'measurePlaceholder', e.target.value)}
                            className="input-field mt-1 font-mono text-indigo-700 bg-indigo-50/50"
                            placeholder="[Measure]"
                        />
                    </div>
                    {card.type !== 'simple' && (
                        <div>
                            <label className="lbl">Target Measure (DAX)</label>
                            <input 
                                type="text" 
                                value={card.targetMeasurePlaceholder}
                                onChange={(e) => updateCard(card.id, 'targetMeasurePlaceholder', e.target.value)}
                                className="input-field mt-1 font-mono text-indigo-700 bg-indigo-50/50"
                                placeholder="[Target]"
                            />
                        </div>
                    )}
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                   <div>
                       <label className="lbl">Preview Text</label>
                       <input 
                         type="text" 
                         value={card.value}
                         onChange={(e) => updateCard(card.id, 'value', e.target.value)}
                         className="input-field mt-1"
                       />
                   </div>
                   {card.type !== 'simple' && (
                     <div>
                        <label className="lbl">Preview % (0-100)</label>
                        <input 
                          type="number" 
                          value={card.progressValue}
                          onChange={(e) => updateCard(card.id, 'progressValue', Number(e.target.value))}
                          className="input-field mt-1"
                        />
                     </div>
                   )}
                </div>

                {/* Comparisons */}
                <div className="bg-white p-3 rounded-lg border border-gray-200 space-y-3">
                  <div>
                    <label className="text-xs font-bold text-gray-700 mb-1 block">Primary Comparison</label>
                    <div className="grid grid-cols-2 gap-2">
                        <input type="text" value={card.subLabel} onChange={(e) => updateCard(card.id, 'subLabel', e.target.value)} className="input-field" placeholder="Label (vs Mês)" />
                        <select value={card.trend} onChange={(e) => updateCard(card.id, 'trend', e.target.value)} className="input-field bg-white">
                             <option value="none">No Icon</option>
                             <option value="up">▲ Up</option>
                             <option value="down">▼ Down</option>
                             <option value="neutral">─ Neutral</option>
                        </select>
                    </div>
                    {card.trend !== 'none' && (
                         <div className="grid grid-cols-2 gap-2 mt-2">
                             <input type="text" value={card.trendValue} onChange={(e) => updateCard(card.id, 'trendValue', e.target.value)} className="input-field" placeholder="Val: +10%" />
                             <input type="text" value={card.trendLogic} onChange={(e) => updateCard(card.id, 'trendLogic', e.target.value)} className="input-field font-mono text-indigo-700" placeholder="DAX: [Val] > 0" />
                         </div>
                    )}
                  </div>
                  
                  <div className="pt-2 border-t border-gray-100">
                     <div className="flex items-center gap-2 mb-2">
                         <input 
                           type="checkbox" 
                           id={`sec-${card.id}`}
                           checked={card.showSecondary}
                           onChange={(e) => updateCard(card.id, 'showSecondary', e.target.checked)}
                           className="rounded text-indigo-600 focus:ring-indigo-500"
                         />
                         <label htmlFor={`sec-${card.id}`} className="text-xs font-bold text-gray-700 cursor-pointer">Secondary Comparison (YoY)</label>
                     </div>

                     {card.showSecondary && (
                        <div className="animate-fadeIn">
                            <div className="grid grid-cols-2 gap-2">
                                <input type="text" value={card.subLabel2} onChange={(e) => updateCard(card.id, 'subLabel2', e.target.value)} className="input-field" placeholder="Label (vs Ano)" />
                                <select value={card.trend2} onChange={(e) => updateCard(card.id, 'trend2', e.target.value)} className="input-field bg-white">
                                    <option value="none">No Icon</option>
                                    <option value="up">▲ Up</option>
                                    <option value="down">▼ Down</option>
                                    <option value="neutral">─ Neutral</option>
                                </select>
                            </div>
                            {card.trend2 !== 'none' && (
                                <div className="grid grid-cols-2 gap-2 mt-2">
                                    <input type="text" value={card.trendValue2} onChange={(e) => updateCard(card.id, 'trendValue2', e.target.value)} className="input-field" placeholder="Val: -2%" />
                                    <input type="text" value={card.trendLogic2} onChange={(e) => updateCard(card.id, 'trendLogic2', e.target.value)} className="input-field font-mono text-indigo-700" placeholder="DAX: [Val] > 0" />
                                </div>
                            )}
                        </div>
                     )}
                  </div>
                </div>

                {/* Icon Picker */}
                {card.type !== 'ring' && (
                  <div>
                     <label className="lbl mb-2 block">Icon</label>
                     <div className="grid grid-cols-6 gap-2">
                        {Object.keys(iconPaths).map((iconKey) => (
                           <button
                             key={iconKey}
                             onClick={() => updateCard(card.id, 'icon', iconKey)}
                             className={`p-2 rounded border flex items-center justify-center transition-all ${card.icon === iconKey ? 'bg-indigo-100 border-indigo-500 text-indigo-700' : 'bg-gray-50 border-gray-200 text-gray-400 hover:bg-gray-100'}`}
                           >
                              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d={iconPaths[iconKey]} />
                              </svg>
                           </button>
                        ))}
                     </div>
                  </div>
                )}
              </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        .input-field {
          width: 100%;
          padding: 0.375rem 0.5rem;
          border-radius: 0.375rem;
          border-width: 1px;
          border-color: #E5E7EB;
          font-size: 0.75rem;
          outline: 2px solid transparent;
        }
        .input-field:focus {
           border-color: #6366f1;
        }
        .lbl {
            font-size: 10px;
            font-weight: 700;
            color: #9CA3AF;
            text-transform: uppercase;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

// Helper for Color
const ColorPicker = ({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) => (
    <div>
        <label className="text-[10px] font-bold text-gray-400 uppercase">{label}</label>
        <div className="flex items-center gap-2 mt-1 bg-white p-1 rounded border border-gray-200">
            <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="h-5 w-6 rounded cursor-pointer border-0 p-0" />
            <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="flex-1 text-[10px] font-mono text-gray-600 outline-none uppercase" />
        </div>
    </div>
);

export default Editor;