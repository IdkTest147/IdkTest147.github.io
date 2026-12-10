import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const entries = [
  { id:'diostream', name:'DioStream', category:'Movies & TV', url:'https://diostream.cc/', description:'Streaming site', tag:'movie' },
  { id:'cihuynime', name:'CihuyNime', category:'Anime', url:'https://cihuynime.fun/', description:'Anime site', tag:'anime' },
  { id:'itch', name:'itch.io', category:'Games', url:'https://itch.io/', description:'Indie games and creations' },
  { id:'crazygames', name:'CrazyGames', category:'Games', url:'https://www.crazygames.com/', description:'Browser games' },
  { id:'coolmath', name:'Coolmath Games', category:'Games', url:'https://www.coolmathgames.com/', description:'Puzzles and casual games' },
  { id:'tubi', name:'Tubi', category:'Movies & TV', url:'https://tubitv.com/', description:'Free movies and television' },
  { id:'bandcamp', name:'Bandcamp', category:'Music', url:'https://bandcamp.com/', description:'Discover independent music' },
  { id:'soundcloud', name:'SoundCloud', category:'Music', url:'https://soundcloud.com/', description:'Music and audio' },
  { id:'gutenberg', name:'Project Gutenberg', category:'Reading', url:'https://www.gutenberg.org/', description:'Free public-domain books' },
  { id:'wikipedia', name:'Wikipedia', category:'Reading', url:'https://www.wikipedia.org/', description:'Explore the encyclopedia' },
  { id:'photopea', name:'Photopea', category:'Web Apps', url:'https://www.photopea.com/', description:'Online image editor' },
  { id:'canva', name:'Canva', category:'Web Apps', url:'https://www.canva.com/', description:'Design and creative tools' },
  { id:'nasa', name:'NASA+', category:'Movies & TV', url:'https://plus.nasa.gov/', description:'Space videos and documentaries' }
];

const categories = ['All','Games','Movies & TV','Anime','Music','Reading','Web Apps','Favourites'];

function App() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [favourites, setFavourites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cyberviolet-favs') || '[]'); } catch { return []; }
  });
  const [active, setActive] = useState(null);

  const shown = useMemo(() => entries.filter(item => {
    const matchesCategory = category === 'All' || (category === 'Favourites' ? favourites.includes(item.id) : item.category === category);
    const matchesQuery = (item.name + ' ' + item.category + ' ' + item.description).toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  }), [category, query, favourites]);

  function toggleFavourite(id) {
    const next = favourites.includes(id) ? favourites.filter(x => x !== id) : [...favourites, id];
    setFavourites(next);
    localStorage.setItem('cyberviolet-favs', JSON.stringify(next));
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <button className="brand" onClick={() => {setActive(null);setCategory('All');}}>
        <span className="brand-mark">CV</span><span>cyberviolet<span className="brand-light"> portal</span></span>
      </button>
      <div className="side-label">your space</div>
      <nav>{categories.map(c => <button key={c} className={'nav-item '+(category===c?'selected':'')} onClick={() => {setCategory(c);setActive(null);}}>
        <span className="nav-dot"/>{c}<span className="nav-count">{c==='Favourites'?favourites.length:''}</span>
      </button>)}</nav>
      <div className="sidebar-bottom"><span className="status-dot"/> portal online <small>your corner of the internet</small></div>
    </aside>

    <main className="main">
      <header className="topbar">
        <div className="crumb">CYBERVIOLET <span>/</span> {active ? active.name.toUpperCase() : category.toUpperCase()}</div>
        <div className="top-actions"><span className="top-pill">✦ personal portal</span></div>
      </header>

      {active ? <section className="viewer-page">
        <div className="viewer-heading">
          <div><button className="back-link" onClick={() => setActive(null)}>← back to portal</button>
            <h1>{active.name}</h1><p>{active.description}</p></div>
          <div className="viewer-actions">
            <button className="subtle-btn" onClick={() => document.getElementById('site-frame')?.contentWindow?.location.reload()}>↻ reload</button>
            <button className="primary-btn" onClick={() => window.open(active.url,'_blank','noopener,noreferrer')}>open externally ↗</button>
          </div>
        </div>
        <div className="frame-wrap">
          <div className="frame-top"><span/><span/><span/><label>{active.url}</label></div>
          <iframe id="site-frame" key={active.id} src={active.url} title={active.name} referrerPolicy="no-referrer" allow="fullscreen; autoplay; encrypted-media; picture-in-picture" />
        </div>
        <p className="embed-note">if this site does not appear, it may not allow third-party embedding. use <button onClick={() => window.open(active.url,'_blank','noopener,noreferrer')}>open externally</button> to visit it in a new tab.</p>
      </section> : <section className="home-page">
        <div className="hero">
          <div className="hero-glow"/>
          <div className="eyebrow"><span/> YOUR DIGITAL UNIVERSE</div>
          <h1>enter the <span>violet</span><br/>dimension.</h1>
          <p>games, shows, music, reading and useful corners of the web, all in one place.</p>
          <div className="hero-meta"><span>✦ {entries.length} destinations</span><span>◈ {categories.length-1} sections</span><span>⌁ made for you</span></div>
        </div>
        <div className="section-head">
          <div><div className="eyebrow">DISCOVER</div><h2>{category === 'All' ? 'your portal' : category}</h2></div>
          <div className="search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="search the portal..." /></div>
        </div>
        <div className="category-chips">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?'chip active-chip':'chip'}>{c}</button>)}</div>
        <div className="site-grid">
          {shown.map((item,i)=><article className="site-card" key={item.id}>
            <div className="card-top"><div className={'site-icon icon-'+(item.category==='Movies & TV'?'movie':item.category==='Anime'?'anime':item.category==='Games'?'game':item.category==='Music'?'music':item.category==='Reading'?'read':'web')}>
              {item.category==='Games'?'✧':item.category==='Anime'?'◉':item.category==='Movies & TV'?'▣':item.category==='Music'?'♫':item.category==='Reading'?'▤':'⌘'}
            </div><button className={'fav-btn '+(favourites.includes(item.id)?'is-fav':'')} onClick={()=>toggleFavourite(item.id)} title="toggle favourite">{favourites.includes(item.id)?'★':'☆'}</button></div>
            <div className="card-category">{item.category}</div><h3>{item.name}</h3><p>{item.description}</p>
            <button className="launch-btn" onClick={()=>setActive(item)}>launch <span>↗</span></button>
          </article>)}
        </div>
        {shown.length===0 && <div className="empty">nothing here yet. try another search or section.</div>}
        <footer>CYBERVIOLET PORTAL <span>✦</span> explore your own way</footer>
      </section>}
    </main>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
