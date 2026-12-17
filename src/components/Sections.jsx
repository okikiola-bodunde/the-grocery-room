import { business, whatsappLink } from '../data/business.js';

const orderLink = whatsappLink('Hi The Grocery Room, I’d like to place an order.');

export function AnnouncementBar() {
  return <div className="announcement"><span className="sparkle">✦</span> Everyday groceries, made easier <span className="sparkle">✦</span></div>;
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="The Grocery Room home"><img src="/brand/social-avatar.png" alt="" /><span>{business.name}</span></a>
      <button className="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu"><span /><span /></button>
      <nav id="main-nav" className="nav"><a href="#shop">What we offer</a><a href="#packages">Grocery packages</a><a href="#how">How it works</a><a className="nav-cta" href={orderLink} target="_blank" rel="noreferrer">Order on WhatsApp <span>↗</span></a></nav>
    </header>
  );
}

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><i /> Your everyday grocery destination</div>
        <h1>Stock up on foodstuffs.<br /><em>Skip the market run.</em></h1>
        <p className="hero-lede">From pantry staples to a full grocery package, get the foodstuffs you need delivered to your doorstep.</p>
        <div className="hero-actions"><a className="button button-primary" href={orderLink} target="_blank" rel="noreferrer">Place an order <span>↗</span></a><a className="text-link" href="#packages">Explore grocery packages <span>↓</span></a></div>
        <div className="hero-note"><span className="note-icon">✳</span><span>For homes, students<br />and growing businesses</span></div>
      </div>
      <div className="hero-visual">
        <div className="photo-frame"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1100&q=85" alt="Fresh produce and pantry ingredients at a grocery market" /><div className="photo-stamp">THE<br />GOOD<br />STUFF <span>✳</span></div></div>
        <div className="floating-card"><span className="card-icon">⌂</span><span>Market favourites,<br /><strong>at your doorstep.</strong></span></div>
        <div className="hero-scribble" aria-hidden="true">✳</div>
      </div>
      <div className="hero-bottom"><span>RICE · BEANS · OIL · SPICES · AND MORE</span><span>{business.serviceAreaLabel.toUpperCase()}</span></div>
    </section>
  );
}

export function OfferSection() {
  const categories = [
    { tone: 'grain', symbol: '◌', index: '01 / PANTRY', title: 'Grains & staples', description: 'Rice, beans, garri, spaghetti and more.' },
    { tone: 'oil', symbol: '◒', index: '02 / COOKING', title: 'Oils & essentials', description: 'Cooking oils and the everyday basics.' },
    { tone: 'spice', symbol: '✳', index: '03 / FLAVOUR', title: 'Spices & more', description: 'The ingredients that bring meals to life.' },
  ];
  return (
    <section className="intro section-wrap" id="shop">
      <div className="section-kicker">A simpler way to stock up</div>
      <div className="intro-grid"><h2>All the good<br />things <em>you need.</em></h2><div><p>Skip the market run. Shop everyday raw foodstuffs with The Grocery Room and spend more time on what matters to you.</p><a className="text-link burgundy-link" href={whatsappLink('Hi The Grocery Room, please share your available foodstuffs.')} target="_blank" rel="noreferrer">Ask us what’s available <span>↗</span></a></div></div>
      <div className="category-grid">{categories.map((category) => <article className={`category-card ${category.tone}`} key={category.index}><div className="category-visual"><span className={`food-shape ${category.tone === 'grain' ? 'rice' : category.tone === 'oil' ? 'bottle' : 'pepper'}`}>{category.symbol}</span></div><div><span className="category-index">{category.index}</span><h3>{category.title}</h3><p>{category.description}</p></div><span className="category-arrow">↗</span></article>)}</div>
    </section>
  );
}

export function RetailerSection() {
  return (
    <section className="retail section-wrap"><div className="retail-mark"><span>G</span><i>R</i></div><div className="retail-copy"><div className="section-kicker">For the ones who stock the shelves</div><h2>Good value for<br /><em>your business, too.</em></h2><p>Retailers can shop wholesale foodstuffs with us. Tell us what your business needs and we’ll help you get started.</p><a className="button button-outline" href={whatsappLink('Hi The Grocery Room, I’m a retailer interested in wholesale pricing.')} target="_blank" rel="noreferrer">Ask about wholesale <span>↗</span></a></div><div className="retail-aside"><span className="aside-star">✳</span><p>One dependable place<br />to stock up on staples.</p></div></section>
  );
}

export function HowItWorksSection() {
  const steps = [
    ['01', 'Send your list', 'Message us on WhatsApp with the foodstuffs or package you want.'],
    ['02', 'We’ll sort the details', 'We’ll confirm availability, your order and delivery details with you.'],
    ['03', 'Get it delivered', 'Your groceries come straight to your doorstep.'],
  ];
  return <section className="how section-wrap" id="how"><div className="how-head"><div><div className="section-kicker">Simple as that</div><h2>From list to <em>doorstep.</em></h2></div><a className="text-link burgundy-link" href={orderLink} target="_blank" rel="noreferrer">Let’s get your list <span>↗</span></a></div><div className="steps">{steps.map(([number, title, description]) => <article key={number}><span className="step-no">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>;
}

export function ClosingSection() {
  return <section className="closing"><div className="closing-pattern" aria-hidden="true">✳</div><img src="/brand/social-avatar.png" alt="The Grocery Room grocery bag logo" /><div className="section-kicker light-kicker">Your everyday grocery destination</div><h2>Make room for<br /><em>easier grocery days.</em></h2><a className="button button-cream" href={orderLink} target="_blank" rel="noreferrer">Order on WhatsApp <span>↗</span></a><p>We’re just a message away.</p></section>;
}

export function SiteFooter() {
  return <footer className="footer"><a href="#top"><img src="/brand/wordmark.png" alt="The Grocery Room" /></a><span>Groceries made easy, one order at a time.</span><a href={whatsappLink('Hi The Grocery Room.')} target="_blank" rel="noreferrer">WhatsApp us ↗</a><small>© {new Date().getFullYear()} The Grocery Room</small></footer>;
}
