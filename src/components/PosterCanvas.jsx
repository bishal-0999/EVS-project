import React, { forwardRef } from 'react';
import { Leaf } from 'lucide-react';

const POSTER_IMAGES = {
  Waves: 'ocean', Fish: 'ocean', Droplets: 'waterfall', TreePine: 'forest',
  Leaf: 'forest', Globe: 'glacier', Flame: 'glacier', Sun: 'solar',
  Zap: 'solar', Wind: 'forest', Cpu: 'solar', Recycle: 'forest',
};

export const PosterCanvas = forwardRef(({ data = {}, className = '' }, ref) => {
  const {
    headline = 'Beat Plastic Pollution',
    subheadline = 'Choose reusable alternatives and protect marine life.',
    actionPoints = [], ctaText = 'Make a difference today',
    badgeText = 'Environmental Action', organizer = 'Eco Awareness Drive',
    bgColor = 'from-cyan-950 via-blue-950 to-slate-950',
    accentColor = '#38bdf8', aspectRatio = 'square', iconType = 'Waves',
    fontStyle = 'display', fontSize = 'large', textAlign = 'left',
  } = data;
  const points = Array.isArray(actionPoints) ? actionPoints.filter(p => p && String(p).trim()).slice(0, 4) : [];
  const format = ['square', 'story', 'banner'].includes(aspectRatio) ? aspectRatio : 'square';
  return <div className="campaign-poster-frame">
    <div ref={ref} id="ecogen-poster-canvas"
      className={`campaign-poster campaign-poster--${format} bg-gradient-to-br ${bgColor} ${className}`}
      style={{ '--poster-accent': accentColor, '--poster-title-size': ({small: '6cqw', medium: '7.5cqw', large: '9cqw', xl: '10.5cqw'})[fontSize] || '9cqw', textAlign }}>
      <div className="campaign-poster-hero">
        <img className="campaign-poster-image" src={`/images/learn/${POSTER_IMAGES[iconType] || 'forest'}.jpg`} alt="" />
        <div className="campaign-poster-shade" />
        <div className="campaign-poster-topline"><span>{badgeText}</span><Leaf aria-hidden="true" /></div>
        <h2 className={fontStyle === 'display' ? 'campaign-poster-title' : 'campaign-poster-title campaign-poster-title--sans'}>{headline}</h2>
      </div>
      <div className="campaign-poster-copy">
        {subheadline && <p className="campaign-poster-message">{subheadline}</p>}
        {points.length > 0 && <div className="campaign-poster-actions">{points.map((point, i) => <p key={i}><span aria-hidden="true">✦</span>{point}</p>)}</div>}
        <footer className="campaign-poster-footer">
          {ctaText && <strong>{ctaText}</strong>}
          <span>{organizer}<small>EcoGen AI · A voice for the planet</small></span>
        </footer>
      </div>
    </div>
  </div>;
});
PosterCanvas.displayName = 'PosterCanvas';
