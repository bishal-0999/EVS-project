import React from 'react';
import { Leaf } from 'lucide-react';
import { LEARN_VISUALS } from '../data/learnVisuals';

const iconCategories = { Waves: 'Plastic Pollution', Fish: 'Plastic Pollution', TreePine: 'Forests', Leaf: 'Forests', Droplets: 'Water Conservation', Sun: 'Renewable Energy', Zap: 'Renewable Energy', Flame: 'Climate Change', Recycle: 'Waste Management' };

export function InspireGallery({ posters, posts, setActivePage, setPosterPresetData }) {
  return (
    <section className="inspire-gallery" aria-labelledby="inspire-heading">
      <header className="inspire-heading">
        <div>
          <p className="inspire-eyebrow"><Leaf size={16} /> Ideas into impact</p>
          <h2 id="inspire-heading">Sample Environmental Posters</h2>
        </div>
        <button className="inspire-button" onClick={() => setActivePage('poster-gen')}>Poster Studio</button>
      </header>
      <div className="inspire-posters">
        {posters.map(poster => {
          const data = poster.previewData || {};
          const photo = (LEARN_VISUALS[poster.category] || LEARN_VISUALS[iconCategories[data.iconType]] || LEARN_VISUALS.Forests).main;
          return <article className="inspire-poster" key={poster.id}>
            <div className="inspire-photo"><img src={photo.src} alt={photo.alt} loading="lazy" /><span>{data.badgeText || poster.category || 'Environmental campaign'}</span></div>
            <div className="inspire-poster-body">
              <h3>{data.headline || poster.title}</h3>
              {data.subheadline && <p>{data.subheadline}</p>}
              {(data.actionPoints?.length > 0 || data.ctaText || data.organizer) && <details className="inspire-details">
                <summary>Campaign details</summary>
                {data.actionPoints?.length > 0 && <ol>{data.actionPoints.filter(Boolean).map((point, i) => <li key={i}>{point}</li>)}</ol>}
                {data.ctaText && <p><strong>{data.ctaText}</strong></p>}
                {data.organizer && <p>{data.organizer}</p>}
              </details>}
              <div className="inspire-card-footer">
                <a href={photo.creditUrl} target="_blank" rel="noreferrer">Photo / Unsplash</a>
                <button className="inspire-button" aria-label={`Customize ${poster.title}`} onClick={() => { setPosterPresetData(data); setActivePage('poster-gen'); }}>Customize</button>
              </div>
            </div>
          </article>;
        })}
        {!posters.length && <p className="inspire-empty">Your next campaign starts here. Open Poster Studio to create your first environmental poster.</p>}
      </div>
      <section className="inspire-archives" aria-labelledby="inspire-archives-title">
        <header><h3 id="inspire-archives-title">Recent Social &amp; Slogan Archives</h3><button onClick={() => setActivePage('history')}>View All History Records</button></header>
        <div className="inspire-records">{posts.map(post => <button key={post.id} className="inspire-record" onClick={() => setActivePage('history')}>
          <span className="inspire-record-meta"><span>{post.type}</span><time dateTime={post.date}>{new Date(post.date).toLocaleDateString()}</time></span>
          <strong>{post.title}</strong><p>{post.content}</p>
        </button>)}</div>
        {!posts.length && <p>Your saved social posts and slogans will appear here.</p>}
      </section>
      <aside className="inspire-impact">
        <div><p className="inspire-eyebrow">Mini Project Alignment</p><h3>UN Sustainable Development Goals</h3></div>
        <div><p>EcoGen AI directly targets SDG 13 (Climate Action), SDG 14 (Life Below Water), and SDG 15 (Life On Land) by providing automated educational advocacy tools.</p><button onClick={() => setActivePage('about')}>Learn about project methodology</button></div>
      </aside>
    </section>
  );
}
