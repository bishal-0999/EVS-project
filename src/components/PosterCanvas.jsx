import React, { forwardRef } from 'react';
import { 
  Waves, TreePine, Sun, Droplets, Flame, Cpu, 
  Globe, Zap, Wind, Sparkles, Leaf, Fish, Recycle,
  CheckCircle2, CheckSquare, Compass, ShieldCheck
} from 'lucide-react';

const ICON_MAP = {
  Waves: Waves,
  TreePine: TreePine,
  Sun: Sun,
  Droplets: Droplets,
  Flame: Flame,
  Cpu: Cpu,
  Globe: Globe,
  Zap: Zap,
  Wind: Wind,
  Sparkles: Sparkles,
  Leaf: Leaf,
  Fish: Fish,
  Recycle: Recycle
};

export const PosterCanvas = forwardRef(({ 
  data = {}, 
  className = '', 
}, ref) => {
  const {
    headline = 'Beat Plastic Pollution',
    subheadline = 'Over 8 million tons of non-biodegradable plastics flood our oceans annually, threatening marine life and contaminating food chains.',
    actionPoints = [
      'Refuse single-use plastic bags, cups, and disposable cutlery',
      'Carry reusable water bottles and steel lunch containers daily',
      'Participate in local campus and riverbank cleanup drives'
    ],
    ctaText = 'Say NO to Single-Use Plastic',
    badgeText = 'SDG 14: Life Below Water',
    organizer = 'EcoGen Ocean Guardians',
    bgColor = 'from-cyan-950 via-blue-950 to-slate-950',
    accentColor = '#38bdf8',
    aspectRatio = 'square', // 'square', 'story', 'banner'
    iconType = 'Waves',
    fontStyle = 'display',
    fontSize = 'large', // 'small', 'medium', 'large', 'xl'
    textAlign = 'left', // 'left', 'center', 'right'
  } = data;

  const IconComponent = ICON_MAP[iconType] || Leaf;

  // Aspect ratio dimensions container classes
  const aspectClasses = {
    square: 'w-full aspect-square max-w-[500px] min-h-[500px]',
    story: 'w-full aspect-[9/16] max-w-[390px] min-h-[620px]',
    banner: 'w-full aspect-[16/9] max-w-[620px] min-h-[380px]'
  }[aspectRatio] || 'w-full aspect-square max-w-[500px] min-h-[500px]';

  // Title font size classes
  const titleSizeClasses = {
    small: 'text-xl sm:text-2xl',
    medium: 'text-2xl sm:text-3xl',
    large: 'text-2xl sm:text-3xl lg:text-4xl',
    xl: 'text-3xl sm:text-4xl lg:text-5xl'
  }[fontSize] || 'text-2xl sm:text-3xl lg:text-4xl';

  // Alignment classes
  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end'
  }[textAlign] || 'text-left items-start';

  const textAlignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }[textAlign] || 'text-left';

  // Filter valid action points (up to 4)
  const validActionPoints = Array.isArray(actionPoints) 
    ? actionPoints.filter(p => p && String(p).trim() !== '').slice(0, 4)
    : [];

  return (
    <div className="flex items-center justify-center p-2">
      <div
        ref={ref}
        id="ecogen-poster-canvas"
        className={`relative overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br ${bgColor} border-2 border-white/20 text-white flex flex-col justify-between p-6 sm:p-8 transition-all select-none ${aspectClasses} ${className}`}
        style={{
          boxShadow: `0 25px 60px -15px ${accentColor}40`,
        }}
      >
        {/* Ambient Glows */}
        <div 
          className="absolute -top-16 -right-16 w-60 h-60 rounded-full blur-3xl opacity-35 pointer-events-none"
          style={{ backgroundColor: accentColor }}
        />
        <div 
          className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ backgroundColor: accentColor }}
        />

        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(${accentColor} 1.5px, transparent 1.5px)`,
            backgroundSize: '24px 24px'
          }}
        />

        {/* 1. TOP HEADER: Badge & Featured Icon */}
        <div className="relative z-10 flex items-center justify-between gap-4 w-full">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md bg-black/40 border border-white/20 shadow-sm">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
            <span style={{ color: accentColor }}>{badgeText || 'Environmental Action'}</span>
          </div>

          <div 
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl p-2.5 backdrop-blur-md bg-white/10 border border-white/20 flex items-center justify-center shadow-lg transition-transform"
            style={{ color: accentColor }}
          >
            <IconComponent className="w-full h-full" />
          </div>
        </div>

        {/* 2. MIDDLE SECTION: Title, Subtitle, & Action Points */}
        <div className={`relative z-10 my-auto py-3 flex flex-col ${alignClasses} w-full space-y-3`}>
          
          {/* Title */}
          <h2 
            className={`font-bold leading-[1.18] tracking-tight drop-shadow-md text-balance ${
              fontStyle === 'display' ? 'font-display' : 'font-sans'
            } ${titleSizeClasses} ${textAlignClass} w-full`}
          >
            {headline}
          </h2>

          {/* Subtitle / Short Message */}
          {subheadline && (
            <p 
              className={`text-slate-200/90 leading-relaxed font-normal text-balance ${
                aspectRatio === 'story' 
                  ? 'text-xs sm:text-sm line-clamp-3' 
                  : aspectRatio === 'banner'
                  ? 'text-xs sm:text-sm line-clamp-2'
                  : 'text-xs sm:text-sm line-clamp-3'
              } ${textAlignClass} w-full`}
            >
              {subheadline}
            </p>
          )}

          {/* 2-4 Action Points Box */}
          {validActionPoints.length > 0 && (
            <div className={`w-full pt-1 space-y-1.5 ${aspectRatio === 'banner' ? 'hidden sm:block' : ''}`}>
              {validActionPoints.map((point, idx) => (
                <div 
                  key={idx}
                  className="flex items-start gap-2 p-2 rounded-xl backdrop-blur-md bg-black/30 border border-white/10 text-[11px] sm:text-xs text-slate-100 shadow-sm"
                >
                  <div 
                    className="w-4 h-4 rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5"
                    style={{ backgroundColor: accentColor, color: '#09120e' }}
                  >
                    {idx + 1}
                  </div>
                  <span className="line-clamp-2 font-medium">{point}</span>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* 3. BOTTOM FOOTER: CTA, Watermark & "Generated by EcoGen AI" */}
        <div className="relative z-10 pt-3 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3 w-full mt-auto">
          
          {/* Call to action pill */}
          {ctaText && (
            <div 
              className="px-4 py-1.5 rounded-xl font-bold text-xs sm:text-sm shadow-lg tracking-wide inline-flex items-center gap-1.5 shrink-0"
              style={{ 
                backgroundColor: accentColor,
                color: '#08100c'
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{ctaText}</span>
            </div>
          )}

          {/* Watermark and EcoGen Project Footer */}
          <div className="flex flex-col sm:items-end text-center sm:text-right">
            <div className="text-[11px] font-bold text-slate-200 flex items-center justify-center sm:justify-end gap-1">
              <Leaf className="w-3 h-3 text-eco-400 inline" />
              <span>{organizer || 'Eco Awareness Drive'}</span>
            </div>
            <div className="text-[9px] text-slate-400 font-semibold tracking-wider uppercase mt-0.5">
              ✨ Generated by EcoGen AI
            </div>
          </div>

        </div>

      </div>
    </div>
  );
});

PosterCanvas.displayName = 'PosterCanvas';
