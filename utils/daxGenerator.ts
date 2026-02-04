import { GlobalConfig, CardConfig, TrendDirection } from '../types';
import { iconPaths } from './icons';

export const generateDAX = (global: GlobalConfig, cards: CardConfig[]): string => {
  const { 
    columns, gap, padding, 
    primaryColor, cardBackgroundColor,
    textColorTitle, textColorValue, textColorSub,
    positiveColor, negativeColor, neutralColor,
    animation, animationDuration, hoverEffect, borderRadius, cardMinHeight, 
    fontSizeTitle, fontSizeValue, fontSizeSub,
    fontWeightTitle, fontWeightValue
  } = global;

  // 1. Generate Animation CSS
  let animationCSS = '';
  const dur = `${animationDuration}s`;
  
  if (animation === 'fadeInUp') {
    animationCSS = `
    @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .animate { animation: fadeInUp ${dur} ease-out forwards; opacity: 0; }`;
  } else if (animation === 'popIn') {
    animationCSS = `
    @keyframes popIn { 0% { opacity: 0; transform: scale(0.5); } 100% { opacity: 1; transform: scale(1); } }
    .animate { animation: popIn ${dur} cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; opacity: 0; }`;
  } else if (animation === 'slideRight') {
    animationCSS = `
    @keyframes slideRight { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
    .animate { animation: slideRight ${dur} ease-out forwards; opacity: 0; }`;
  }

  // 2. Generate Hover CSS
  let hoverCSS = '';
  switch (hoverEffect) {
      case 'lift':
          hoverCSS = `
    .card:hover { transform: translateY(-4px); box-shadow: 0 10px 20px rgba(0,0,0,0.12); z-index: 10; border-color: ${primaryColor}; }`;
          break;
      case 'scale':
          hoverCSS = `
    .card:hover { transform: scale(1.02); z-index: 10; border-color: ${primaryColor}; }`;
          break;
      case 'glow':
          hoverCSS = `
    .card:hover { box-shadow: 0 0 15px ${primaryColor}40; border-color: ${primaryColor}; z-index: 10; }`;
          break;
      case 'border':
          hoverCSS = `
    .card:hover { border-color: ${primaryColor}; background-color: ${cardBackgroundColor === '#ffffff' ? '#fafafa' : cardBackgroundColor}; }`;
          break;
      default:
          hoverCSS = '';
  }

  // 3. Start DAX Construction
  let dax = `Visual_Gerado = 
/* ==================================================
   GERADOR DE CARDS - DAX PERSONALIZADO
   ================================================== */

-- 1. INPUTS DE DADOS
`;

  cards.forEach((card, index) => {
    const i = index + 1;
    dax += `
-- === CARD ${i}: ${card.title} ===
VAR _L${i}_Titulo     = "${card.title}"
VAR _L${i}_Valor      = ${card.measurePlaceholder}
VAR _L${i}_Sub        = "${card.subLabel}"
`;
    // Target Logic for Progress/Ring
    if (card.type !== 'simple') {
      const target = card.targetMeasurePlaceholder.trim() || "1";
      dax += `VAR _L${i}_Target     = ${target}
VAR _L${i}_Pct        = DIVIDE(${card.measurePlaceholder}, _L${i}_Target, 0)
`;
    }

    // Trend 1 Logic
    if (card.trend !== 'none') {
        dax += `VAR _L${i}_TrendVal   = "${card.trendValue}"
VAR _L${i}_IsPositive = ${card.trendLogic}
`;
    }

    // Trend 2 Logic (Secondary)
    if (card.showSecondary) {
      dax += `VAR _L${i}_Sub2       = "${card.subLabel2}"
VAR _L${i}_TrendVal2  = "${card.trendValue2}"
VAR _L${i}_IsPos2     = ${card.trendLogic2}
`;
    }
  });

  dax += `
-- 2. CONFIGURAÇÃO DE ESTILOS (CSS)
VAR _CorPrimaria   = "${primaryColor}"
VAR _CorBg         = "${cardBackgroundColor}"
VAR _CorTitulo     = "${textColorTitle}"
VAR _CorValor      = "${textColorValue}"
VAR _CorSub        = "${textColorSub}"
VAR _CorPositiva   = "${positiveColor}"
VAR _CorNegativa   = "${negativeColor}"
VAR _CorNeutra     = "${neutralColor}"
VAR _Gap           = "${gap}px"
VAR _Padding       = "${padding}px"
VAR _MinHeight     = "${cardMinHeight}px"

VAR _CSS = "
<style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
    
    * { box-sizing: border-box; }
    
    .container {
        display: grid;
        grid-template-columns: repeat(${columns}, 1fr);
        gap: " & _Gap & ";
        font-family: 'Inter', sans-serif;
        width: 100%;
        padding: 4px; 
    }

    /* Responsividade simples para telas pequenas */
    @media (max-width: 400px) {
      .container { grid-template-columns: 1fr !important; }
    }

    .card {
        background: " & _CorBg & ";
        border-radius: ${borderRadius}px;
        padding: " & _Padding & ";
        box-shadow: 0 4px 6px rgba(0,0,0,0.04);
        border: 1px solid rgba(0,0,0,0.05);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        min-height: " & _MinHeight & ";
        transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        position: relative;
    }
    
    /* Decoration Line */
    .card::before {
        content: ''; position: absolute; left: 0; top: 15px; bottom: 15px; width: 4px;
        background: " & _CorPrimaria & "; border-radius: 0 4px 4px 0;
    }

    ${hoverCSS}

    .header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; padding-left: 8px; }
    
    .title { 
      font-size: ${fontSizeTitle}px; 
      font-weight: ${fontWeightTitle}; 
      color: " & _CorTitulo & "; 
      text-transform: uppercase; 
      letter-spacing: 0.5px; 
    }
    
    .value { 
      font-size: ${fontSizeValue}px; 
      font-weight: ${fontWeightValue}; 
      color: " & _CorValor & "; 
      letter-spacing: -0.5px; 
      padding-left: 8px; 
      line-height: 1.1; 
      margin-bottom: 4px;
    }
    
    /* Footer Area */
    .footer { 
       margin-top: auto; 
       padding-left: 8px; 
       padding-top: 12px;
       display: flex;
       flex-direction: column;
       gap: 6px;
    }
    
    .comparison-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      font-size: ${fontSizeSub}px; 
      color: " & _CorSub & "; 
      font-weight: 500;
    }

    /* Trend Badge */
    .trend-badge { 
      font-size: 10px; 
      font-weight: 700; 
      padding: 2px 6px; 
      border-radius: 4px; 
      display: flex; 
      align-items: center; 
      gap: 3px; 
    }
    
    .t-up { color: " & _CorPositiva & "; background: rgba(0,0,0,0.03); }
    .t-down { color: " & _CorNegativa & "; background: rgba(0,0,0,0.03); }
    .t-neutral { color: " & _CorNeutra & "; background: rgba(0,0,0,0.03); }

    /* Progress Bar */
    .progress-track { width: 100%; height: 6px; background: #F3F4F6; border-radius: 99px; overflow: hidden; margin-top: 8px; margin-bottom: 4px; }
    .progress-fill { height: 100%; background: " & _CorPrimaria & "; border-radius: 99px; width: 0; animation: loadBar 1s ease-out forwards; }
    @keyframes loadBar { from { width: 0; } }

    /* Ring Chart (SVG) */
    .ring-container { position: relative; width: 50px; height: 50px; }
    .ring-svg { transform: rotate(-90deg); width: 100%; height: 100%; }
    .ring-bg { fill: none; stroke: #F3F4F6; stroke-width: 5; }
    .ring-val { fill: none; stroke: " & _CorPrimaria & "; stroke-width: 5; stroke-linecap: round; stroke-dasharray: 126; stroke-dashoffset: 126; animation: fillRing 1s ease-out forwards; }
    .ring-text { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 10px; font-weight: 700; color: " & _CorValor & "; }
    @keyframes fillRing { to { stroke-dashoffset: var(--offset); } }

    /* Icon Box */
    .icon-box { 
       width: 32px; height: 32px; 
       background: rgba(0,0,0,0.03); 
       border-radius: 8px; 
       display: flex; align-items: center; justify-content: center; 
       color: #6B7280; 
    }
    .icon-box svg { width: 18px; height: 18px; }

    ${animationCSS}
</style>
"

VAR _HTML = "<div class='container'>" & 
`;

  // 4. Generate HTML Content for Cards
  cards.forEach((card, index) => {
    const i = index + 1;
    const delay = (index * 0.1).toFixed(1);
    
    // --- Helper for Trend Logic ---
    const buildTrend = (suffix: string, logic: string, value: string, type: TrendDirection) => {
       if (type === 'none') return `VAR _TrendHtml${suffix} = ""`;
       
       return `
        VAR _Class${suffix} = IF(${logic}, "t-up", "t-down")
        VAR _Icon${suffix}  = IF(${logic}, "▲", "▼")
        VAR _TrendHtml${suffix} = "<span class='trend-badge " & _Class${suffix} & "'>" & _Icon${suffix} & " " & ${value} & "</span>"`;
    };

    // Primary Trend
    const trend1Block = buildTrend(`${i}`, card.trendLogic, `_L${i}_TrendVal`, card.trend);
    
    // Secondary Trend
    const trend2Block = card.showSecondary 
        ? buildTrend(`${i}_2`, card.trendLogic2, `_L${i}_TrendVal2`, card.trend2)
        : `VAR _TrendHtml${i}_2 = ""`;

    // Progress/Ring Calculation
    let extraVisual = '';
    let extraVars = '';
    
    if (card.type === 'progress') {
        // Clamp percentage between 0 and 100 for CSS width
        extraVars = `VAR _PctCSS${i} = MIN(100, MAX(0, INT(_L${i}_Pct * 100))) & "%"`;
        extraVisual = `<div class='progress-track'><div class='progress-fill' style='width: " & _PctCSS${i} & "'></div></div>`;
    } else if (card.type === 'ring') {
        // Circumference 2*PI*20 ≈ 126 (Radius 20)
        extraVars = `
        VAR _PctVal${i} = _L${i}_Pct * 100
        VAR _Offset${i} = 126 - (126 * MIN(1, MAX(0, _L${i}_Pct)))
        `;
    }

    // Icon generation
    const svgPath = iconPaths[card.icon] || iconPaths['circle'];
    const iconHtml = `
            <div class='icon-box'>
               <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='${svgPath}'/></svg>
            </div>`;

    // --- Build Card String ---
    dax += `
    -- Card ${i} Gen
    ${trend1Block}
    ${trend2Block}
    ${extraVars}
    "<div class='card animate' style='animation-delay: ${delay}s'>
        <div class='header'>
            <div class='title'>" & _L${i}_Titulo & "</div>
            ${card.type === 'ring' ? `
            <div class='ring-container'>
                <svg class='ring-svg' viewBox='0 0 50 50'>
                    <circle class='ring-bg' cx='25' cy='25' r='20'></circle>
                    <circle class='ring-val' cx='25' cy='25' r='20' style='--offset: " & _Offset${i} & "'></circle>
                </svg>
                <div class='ring-text'>" & INT(_PctVal${i}) & "%</div>
            </div>` : iconHtml}
        </div>
        
        <div class='body'>
            <div class='value'>" & _L${i}_Valor & "</div>
            ${extraVisual}
        </div>

        <div class='footer'>
            <div class='comparison-row'>
                <span>" & _L${i}_Sub & "</span>
                " & _TrendHtml${i} & "
            </div>
            ${card.showSecondary ? `
            <div class='comparison-row'>
                <span>" & _L${i}_Sub2 & "</span>
                " & _TrendHtml${i}_2 & "
            </div>` : ''}
        </div>
    </div>" & 
`;
  });

  dax += `"" -- Fim concat
    & "</div>"

RETURN _CSS & _HTML
`;

  return dax;
};