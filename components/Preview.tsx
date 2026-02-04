import React from 'react';
import { GlobalConfig, CardConfig, ViewportMode } from '../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { iconPaths } from '../utils/icons';

interface PreviewProps {
  global: GlobalConfig;
  cards: CardConfig[];
  viewport: ViewportMode;
}

const Preview: React.FC<PreviewProps> = ({ global, cards, viewport }) => {
  
  // Hover CSS Logic
  let hoverStyles = '';
  switch (global.hoverEffect) {
      case 'lift':
          hoverStyles = `transform: translateY(-4px); box-shadow: 0 10px 20px rgba(0,0,0,0.12); z-index: 10; border-color: var(--p-primary);`;
          break;
      case 'scale':
          hoverStyles = `transform: scale(1.02); z-index: 10; border-color: var(--p-primary);`;
          break;
      case 'glow':
          hoverStyles = `box-shadow: 0 0 15px rgba(var(--p-primary-rgb), 0.4); border-color: var(--p-primary); z-index: 10;`;
          break;
      case 'border':
          hoverStyles = `border-color: var(--p-primary);`;
          break;
      default:
          hoverStyles = '';
  }

  // Animation CSS Logic
  const animationDuration = `${global.animationDuration}s`;
  const animationRule = global.animation === 'none' ? 'none' : `${global.animation} ${animationDuration} ease-out forwards`;

  const dynamicStyles = `
    :root {
      --p-primary: ${global.primaryColor};
      --p-bg: ${global.cardBackgroundColor};
      --p-text-title: ${global.textColorTitle};
      --p-text-val: ${global.textColorValue};
      --p-text-sub: ${global.textColorSub};
      --p-pos: ${global.positiveColor};
      --p-neg: ${global.negativeColor};
      --p-neu: ${global.neutralColor};
      --p-radius: ${global.borderRadius}px;
      --p-gap: ${global.gap}px;
      --p-pad: ${global.padding}px;
      --p-min-h: ${global.cardMinHeight}px;
    }

    /* Keyframes Definitions */
    @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes popIn { 0% { opacity: 0; transform: scale(0.5); } 100% { opacity: 1; transform: scale(1); } }
    @keyframes slideRight { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes loadBar { from { width: 0; } }
    @keyframes fillRing { to { stroke-dashoffset: var(--offset); } }

    .preview-container {
       display: grid;
       grid-template-columns: repeat(${global.columns}, 1fr);
       gap: var(--p-gap);
       width: 100%;
       padding: 4px;
    }

    .preview-card {
       background-color: var(--p-bg);
       border-radius: var(--p-radius);
       padding: var(--p-pad);
       min-height: var(--p-min-h);
       box-shadow: 0 4px 6px rgba(0,0,0,0.04);
       border: 1px solid rgba(0,0,0,0.05);
       display: flex;
       flex-direction: column;
       justify-content: space-between;
       position: relative;
       transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
       overflow: hidden;
       /* Animation Application */
       opacity: ${global.animation === 'none' ? 1 : 0};
       animation: ${animationRule};
    }

    .preview-card:hover {
       ${hoverStyles}
    }

    /* Decoration Line */
    .preview-card::before {
        content: ''; position: absolute; left: 0; top: 15px; bottom: 15px; width: 4px;
        background: var(--p-primary); border-radius: 0 4px 4px 0;
    }

    /* Typography */
    .p-title { 
      font-size: ${global.fontSizeTitle}px; 
      font-weight: ${global.fontWeightTitle}; 
      color: var(--p-text-title); 
      text-transform: uppercase; 
      letter-spacing: 0.5px; 
    }
    .p-val { 
      font-size: ${global.fontSizeValue}px; 
      font-weight: ${global.fontWeightValue}; 
      color: var(--p-text-val); 
      line-height: 1.1; 
      margin-bottom: 4px;
    }
    .p-sub {
      font-size: ${global.fontSizeSub}px; 
      font-weight: 500; 
      color: var(--p-text-sub); 
    }

    /* Visuals */
    .p-track { width: 100%; height: 6px; background: #F3F4F6; border-radius: 99px; overflow: hidden; margin-top: 8px; margin-bottom: 4px; }
    .p-fill { height: 100%; background: var(--p-primary); border-radius: 99px; width: 0; animation: loadBar 1s ease-out forwards; }
    
    .p-ring-bg { fill: none; stroke: #F3F4F6; stroke-width: 5; }
    .p-ring-val { fill: none; stroke: var(--p-primary); stroke-width: 5; stroke-linecap: round; stroke-dasharray: 126; stroke-dashoffset: 126; animation: fillRing 1s ease-out forwards; }

    /* Media Queries for Viewport Simulation */
    ${viewport === 'mobile' ? `.preview-container { grid-template-columns: 1fr !important; }` : ''}
    ${viewport === 'tablet' ? `.preview-container { grid-template-columns: repeat(2, 1fr) !important; }` : ''}
  `;

  // Calculate container width based on viewport
  const containerWidth = 
    viewport === 'mobile' ? '375px' : 
    viewport === 'tablet' ? '768px' : 
    '100%';

  return (
    <div className="w-full h-full bg-[#e5e5f7] bg-[radial-gradient(#444cf7_0.5px,transparent_0.5px),radial-gradient(#444cf7_0.5px,#e5e5f7_0.5px)] [background-size:20px_20px] p-8 overflow-y-auto flex justify-center items-start">
        {/* Inject Dynamic CSS */}
        <style>{dynamicStyles}</style>

        <div 
          style={{ width: containerWidth, transition: 'width 0.3s ease' }}
          className="preview-container"
        >
          {cards.map((card, idx) => {
            const renderTrend = (type: string, value: string) => {
                if(type === 'none') return null;
                const isPos = type === 'up';
                const isNeg = type === 'down';
                const color = isPos ? global.positiveColor : isNeg ? global.negativeColor : global.neutralColor;
                return (
                   <span 
                     className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
                     style={{ color: color, backgroundColor: 'rgba(0,0,0,0.03)' }}
                   >
                      {isPos && <TrendingUp size={10} />}
                      {isNeg && <TrendingDown size={10} />}
                      {!isPos && !isNeg && <Minus size={10} />}
                      {value}
                   </span>
                )
            };

            return (
            <div 
              // Key ensures re-render when animation/hover settings change
              key={card.id + global.animation + global.hoverEffect + global.animationDuration}
              className="preview-card"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Header */}
              <div className="flex justify-between items-center pl-2 mb-2">
                <span className="p-title">{card.title}</span>
                
                {card.type === 'ring' ? (
                   <div className="relative w-12 h-12">
                      <svg viewBox="0 0 50 50" className="w-full h-full transform -rotate-90">
                        <circle className="p-ring-bg" cx="25" cy="25" r="20" />
                        <circle 
                            className="p-ring-val" 
                            cx="25" 
                            cy="25" 
                            r="20" 
                            style={{"--offset": 126 - (126 * Math.min(1, Math.max(0, card.progressValue / 100)))} as any} 
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold" style={{color: global.textColorValue}}>
                        {card.progressValue}%
                      </div>
                   </div>
                ) : (
                   <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.03)', color: '#6B7280' }}>
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={iconPaths[card.icon] || iconPaths['circle']} />
                      </svg>
                   </div>
                )}
              </div>

              {/* Value & Viz */}
              <div className="pl-2">
                 <div className="p-val">{card.value}</div>
                 
                 {card.type === 'progress' && (
                   <div className="p-track">
                     <div className="p-fill" style={{ width: `${Math.min(100, Math.max(0, card.progressValue))}%` }} />
                   </div>
                 )}
              </div>

              {/* Footer */}
              <div className="mt-auto pl-2 pt-3 flex flex-col gap-1.5">
                 <div className="flex justify-between items-center">
                    <span className="p-sub">{card.subLabel}</span>
                    {renderTrend(card.trend, card.trendValue)}
                 </div>
                 
                 {card.showSecondary && (
                    <div className="flex justify-between items-center">
                        <span className="p-sub">{card.subLabel2}</span>
                        {renderTrend(card.trend2, card.trendValue2)}
                    </div>
                 )}
              </div>
            </div>
          )})}
        </div>
    </div>
  );
};

export default Preview;