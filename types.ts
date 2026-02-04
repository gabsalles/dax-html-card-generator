export type CardType = 'simple' | 'progress' | 'ring';
export type TrendDirection = 'up' | 'down' | 'neutral' | 'none';
export type AnimationType = 'none' | 'fadeInUp' | 'popIn' | 'slideRight';
export type HoverEffect = 'none' | 'lift' | 'scale' | 'glow' | 'border';
export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export interface CardConfig {
  id: string;
  title: string;
  measurePlaceholder: string; // The main value
  
  // Visual type of the card
  type: CardType;

  // Progress/Ring Target
  targetMeasurePlaceholder: string; // New: For calculating % dynamically

  // Primary Comparison (e.g. MoM)
  subLabel: string;
  trend: TrendDirection;
  trendValue: string;
  trendLogic: string; 

  // Secondary Comparison (e.g. YoY) - New
  showSecondary: boolean;
  subLabel2: string;
  trend2: TrendDirection;
  trendValue2: string;
  trendLogic2: string;

  // Visuals
  value: string; // Preview value
  progressValue: number; // Preview %
  icon: string;
  isOpen?: boolean; // UX: For accordion state
}

export interface GlobalConfig {
  columns: number;
  gap: number;
  padding: number; // New: Card internal margin/padding
  
  // Colors
  primaryColor: string; // Accent color (bars, icons)
  cardBackgroundColor: string; // New: Card Background
  textColorTitle: string; // New
  textColorValue: string; // New
  textColorSub: string; // New
  positiveColor: string;
  negativeColor: string;
  neutralColor: string; // New

  // Layout & Type
  borderRadius: number;
  cardMinHeight: number;
  fontSizeTitle: number;
  fontSizeValue: number;
  fontSizeSub: number;
  fontWeightTitle: number;
  fontWeightValue: number;
  
  // Interactivity
  animation: AnimationType;
  animationDuration: number; // New: Duration in seconds
  hoverEffect: HoverEffect; // New: Hover style
}