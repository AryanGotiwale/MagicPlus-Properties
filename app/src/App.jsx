
import './index.css';
import React, { useEffect } from 'react';

function App() {
  useEffect(() => {
    // Scroll reveal observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // FAQ accordion
    const faqHandlers = [];
    document.querySelectorAll('.faq-item').forEach(item => {
      const q = item.querySelector('.faq-q');
      if (q) {
        const handler = () => {
          const isOpen = item.classList.contains('open');
          document.querySelectorAll('.faq-item.open').forEach(i => i !== item && i.classList.remove('open'));
          item.classList.toggle('open', !isOpen);
        };
        q.addEventListener('click', handler);
        faqHandlers.push({ el: q, handler });
      }
    });

    // Mobile menu toggle
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    let menuOpen = false;
    const handleMenu = () => {
      menuOpen = !menuOpen;
      menuBtn?.setAttribute('aria-expanded', String(menuOpen));
      if (mobileMenu) {
        mobileMenu.style.maxHeight = menuOpen ? mobileMenu.scrollHeight + 'px' : '0px';
        mobileMenu.style.opacity = menuOpen ? '1' : '0';
      }
    };
    menuBtn?.addEventListener('click', handleMenu);

    const mobileLinks = mobileMenu?.querySelectorAll('a') || [];
    const handleLinkClick = () => {
      menuOpen = false;
      menuBtn?.setAttribute('aria-expanded', 'false');
      if (mobileMenu) {
        mobileMenu.style.maxHeight = '0px';
        mobileMenu.style.opacity = '0';
      }
    };
    mobileLinks.forEach(a => a.addEventListener('click', handleLinkClick));

    // Market chip toggle
    const marketChips = document.querySelectorAll('.market-chip');
    const handleChip = (e) => {
      e.currentTarget.classList.toggle('active');
    };
    marketChips.forEach(chip => chip.addEventListener('click', handleChip));

    return () => {
      observer.disconnect();
      faqHandlers.forEach(({ el, handler }) => el.removeEventListener('click', handler));
      menuBtn?.removeEventListener('click', handleMenu);
      mobileLinks.forEach(a => a.removeEventListener('click', handleLinkClick));
      marketChips.forEach(chip => chip.removeEventListener('click', handleChip));
    };
  }, []);

  return (
    <div className="antialiased">
      

{/* ============ NAV ============ */}
<nav id="nav" className="fixed top-0 inset-x-0 z-50">
  <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between">
    <a href="#top" className="flex items-center gap-3">
      <img src="logo.png" alt="MagicPlus Property Logo" className="h-10 w-auto" />
      <div className="font-display text-xl leading-none" style={{fontWeight: '600'}}>
        MAGICPLUS<span style={{color: 'var(--emerald)'}}>+</span>
        <span className="block text-[10px] tracking-[0.12em] mt-0.5" style={{fontFamily: '\'Inter\',sans-serif', color: 'var(--ink-faint)', fontWeight: '600'}}>PROPERTY</span>
      </div>
    </a>

    <div className="hidden lg:flex items-center gap-9 text-[14px]">
      <a href="#properties" className="nav-link">Projects</a>
      <a href="#why-us" className="nav-link">Why Us</a>
      <a href="#locations" className="nav-link">Locations</a>
      <a href="#faq" className="nav-link">FAQ</a>
      <a href="#contact" className="nav-link">Contact</a>
    </div>

    <div className="hidden lg:flex items-center gap-3">
      <a href="tel:+919623818786" className="text-sm px-4 py-2.5 rounded-full btn-outline">Call Now</a>
      <a href="https://wa.me/919623818786?text=Hi%2C%20I%20am%20interested%20in%20exploring%20premium%20property%20opportunities%20in%20Pune.%20Please%20share%20suitable%20projects%2C%20pricing%20and%20availability." target="_blank" rel="noopener" className="btn-whatsapp text-sm px-4 py-2.5 rounded-full font-medium flex items-center gap-2">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.11c-.24.68-1.41 1.31-1.94 1.35-.5.05-1.02.24-3.39-.71-2.87-1.15-4.71-4.04-4.85-4.23-.14-.19-1.15-1.53-1.15-2.92s.72-2.07.98-2.35c.24-.27.53-.34.7-.34h.5c.16 0 .38-.03.58.44.24.56.79 1.95.86 2.09.07.14.11.31.02.5-.09.19-.14.31-.28.47-.14.16-.29.36-.42.48-.14.14-.28.28-.12.55.16.27.72 1.19 1.55 1.93 1.06.95 1.96 1.25 2.23 1.39.27.14.43.11.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.25.09 1.6.75 1.87.89.27.14.45.2.52.32.07.11.07.65-.17 1.29Z"/></svg>
        WhatsApp
      </a>
    </div>

    <button id="menuBtn" className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu">
      <span className="block w-6 h-px bg-current"></span>
      <span className="block w-6 h-px bg-current"></span>
    </button>
  </div>

  <div id="mobileMenu" className="lg:hidden overflow-hidden max-h-0 opacity-0 border-t" style={{borderColor: 'var(--line)'}}>
    <div className="px-6 py-6 flex flex-col gap-5 text-[15px]" style={{background: 'var(--surface)'}}>
      <a href="#properties" className="nav-link">Projects</a>
      <a href="#why-us" className="nav-link">Why Us</a>
      <a href="#locations" className="nav-link">Locations</a>
      <a href="#faq" className="nav-link">FAQ</a>
      <a href="#contact" className="nav-link">Contact</a>
      <div className="flex gap-3 mt-2">
        <a href="tel:+919623818786" className="flex-1 text-center text-sm px-4 py-3 rounded-full btn-outline">Call Now</a>
        <a href="https://wa.me/919623818786" target="_blank" rel="noopener" className="flex-1 text-center btn-whatsapp text-sm px-4 py-3 rounded-full font-medium">WhatsApp</a>
      </div>
    </div>
  </div>
</nav>

{/* ============ HERO ============ */}
<header id="top" className="plan-frame max-w-7xl mx-auto px-6 lg:px-10 pt-36 pb-16 lg:pt-44 lg:pb-24">
  <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
    <div>
      <div className="hero-h d1 measure-tick flex items-center gap-2 mb-6">
        <span className="w-1.5 h-1.5 rounded-full" style={{background: 'var(--emerald)'}}></span>
        Pune's Premium Property Opportunities, Simplified
      </div>
      <h1 className="hero-h d2 font-display leading-[1.04] text-[11vw] sm:text-[7vw] lg:text-[3.6vw]" style={{fontWeight: '600', letterSpacing: '-0.01em'}}>
        Premium properties.<br /><span style={{color: 'var(--emerald)'}}>Smarter</span> investments.
      </h1>
      <p className="hero-h d3 mt-6 max-w-md text-[16px] leading-relaxed" style={{color: 'var(--ink-soft)'}}>
        MAGICPLUS PROPERTY connects you with verified residential, commercial and investment opportunities across Pune — from South Pune to Hinjawadi — matched to your budget and goals.
      </p>
      <div className="hero-h d3 mt-9 flex flex-wrap items-center gap-4">
        <a href="#properties" className="btn-primary px-7 py-3.5 rounded-full text-sm font-medium">Explore Properties</a>
        <a href="https://wa.me/919623818786?text=Hi%2C%20I%20am%20interested%20in%20exploring%20premium%20property%20opportunities%20in%20Pune.%20Please%20share%20suitable%20projects%2C%20pricing%20and%20availability." target="_blank" rel="noopener" className="btn-whatsapp px-7 py-3.5 rounded-full text-sm font-medium flex items-center gap-2">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.11c-.24.68-1.41 1.31-1.94 1.35-.5.05-1.02.24-3.39-.71-2.87-1.15-4.71-4.04-4.85-4.23-.14-.19-1.15-1.53-1.15-2.92s.72-2.07.98-2.35c.24-.27.53-.34.7-.34h.5c.16 0 .38-.03.58.44.24.56.79 1.95.86 2.09.07.14.11.31.02.5-.09.19-.14.31-.28.47-.14.16-.29.36-.42.48-.14.14-.28.28-.12.55.16.27.72 1.19 1.55 1.93 1.06.95 1.96 1.25 2.23 1.39.27.14.43.11.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.25.09 1.6.75 1.87.89.27.14.45.2.52.32.07.11.07.65-.17 1.29Z"/></svg>
          WhatsApp Advisor
        </a>
      </div>

      <div className="hero-h d3 mt-10 flex items-center gap-6" style={{color: 'var(--ink-faint)'}}>
        <p className="text-xs">Working with reputed developers across</p>
        <div className="flex gap-4 text-xs font-medium" style={{color: 'var(--ink-soft)'}}>
          <span>Kharadi</span><span>Baner</span><span>Hinjawadi</span><span>NIBM</span>
        </div>
      </div>
    </div>

    <div className="hero-visual relative">
      <div className="aspect-[4/5] rounded-2xl overflow-hidden" style={{border: '1px solid var(--line)'}}>
        <img src="/hero_premium.jpg" alt="Modern premium residential tower in Pune against a clear sky" className="w-full h-full object-cover" />
      </div>
      <div className="absolute -bottom-6 -left-6 sm:-left-8 bg-white rounded-xl p-5 hidden sm:block" style={{border: '1px solid var(--line)', boxShadow: '0 20px 46px rgba(16,22,19,.1)'}}>
        <p className="font-display text-2xl" style={{fontWeight: '600'}}>500+</p>
        <p className="measure-tick mt-1">verified property opportunities</p>
      </div>
    </div>
  </div>
</header>

{/* ============ WHY MAGICPLUS ============ */}
<section id="why-us" className="plan-frame max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
  <div className="reveal mb-12 max-w-lg">
    <h2 className="font-display text-3xl lg:text-4xl leading-[1.1] mb-4" style={{fontWeight: '600'}}>Your property search, simplified.</h2>
    <p className="text-[15px]" style={{color: 'var(--ink-soft)'}}>One advisory relationship, every serious opportunity in the city — instead of chasing a dozen developer sales offices yourself.</p>
  </div>

  <div className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
    <div className="verified-card rounded-xl p-6 pt-8">
      <div className="verified-tick"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><path d="M4 12l5 5L20 6"/></svg></div>
      <h3 className="font-display text-lg mb-2" style={{fontWeight: '600'}}>Curated opportunities</h3>
      <p className="text-sm" style={{color: 'var(--ink-soft)'}}>Every listing screened against title, pricing and developer track record before it reaches you.</p>
    </div>
    <div className="verified-card rounded-xl p-6 pt-8">
      <div className="verified-tick"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><path d="M4 12l5 5L20 6"/></svg></div>
      <h3 className="font-display text-lg mb-2" style={{fontWeight: '600'}}>Reputed developers</h3>
      <p className="text-sm" style={{color: 'var(--ink-soft)'}}>Channel partnerships with established names building across Pune's key micro-markets.</p>
    </div>
    <div className="verified-card rounded-xl p-6 pt-8">
      <div className="verified-tick"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><path d="M4 12l5 5L20 6"/></svg></div>
      <h3 className="font-display text-lg mb-2" style={{fontWeight: '600'}}>Residential &amp; commercial</h3>
      <p className="text-sm" style={{color: 'var(--ink-soft)'}}>Homes, showrooms, offices and investment assets, handled by the same advisory team.</p>
    </div>
    <div className="verified-card rounded-xl p-6 pt-8">
      <div className="verified-tick"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><path d="M4 12l5 5L20 6"/></svg></div>
      <h3 className="font-display text-lg mb-2" style={{fontWeight: '600'}}>Personalized consultation</h3>
      <p className="text-sm" style={{color: 'var(--ink-soft)'}}>Recommendations matched to your budget, timeline and location preference — not a generic list.</p>
    </div>
    <div className="verified-card rounded-xl p-6 pt-8">
      <div className="verified-tick"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><path d="M4 12l5 5L20 6"/></svg></div>
      <h3 className="font-display text-lg mb-2" style={{fontWeight: '600'}}>Site visit assistance</h3>
      <p className="text-sm" style={{color: 'var(--ink-soft)'}}>We schedule, coordinate and accompany you — you just show up and look around.</p>
    </div>
    <div className="verified-card rounded-xl p-6 pt-8">
      <div className="verified-tick"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><path d="M4 12l5 5L20 6"/></svg></div>
      <h3 className="font-display text-lg mb-2" style={{fontWeight: '600'}}>Investment-focused guidance</h3>
      <p className="text-sm" style={{color: 'var(--ink-soft)'}}>Location trajectory and rental potential weighed alongside price, not just floor plans.</p>
    </div>
  </div>
</section>

{/* ============ CHOOSE YOUR PROPERTY ============ */}
<section className="plan-frame max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28" style={{background: 'var(--surface-alt)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)'}}>
  <div className="reveal mb-12">
    <h2 className="font-display text-3xl lg:text-4xl leading-[1.1]" style={{fontWeight: '600'}}>What are you looking for?</h2>
  </div>

  <div className="reveal grid md:grid-cols-3 gap-5">
    <a href="#properties" className="type-card rounded-xl block">
      <div className="aspect-[4/5] relative">
        <img src="/luxury_home.jpg" className="w-full h-full object-cover" alt="Luxury residential apartment interior" />
        <div className="absolute inset-0" style={{background: 'linear-gradient(0deg, rgba(16,22,19,.82) 0%, rgba(16,22,19,.05) 60%)'}}></div>
        <div className="absolute bottom-0 p-6">
          <h3 className="font-display text-xl mb-1.5" style={{fontWeight: '600', color: '#fff'}}>Luxury Home</h3>
          <p className="text-sm" style={{color: '#E6EAE6'}}>Discover premium residential properties.</p>
        </div>
      </div>
    </a>
    <a href="#properties" className="type-card rounded-xl block">
      <div className="aspect-[4/5] relative">
        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=900&auto=format&fit=crop" className="w-full h-full object-cover" alt="Modern commercial retail storefront" />
        <div className="absolute inset-0" style={{background: 'linear-gradient(0deg, rgba(16,22,19,.82) 0%, rgba(16,22,19,.05) 60%)'}}></div>
        <div className="absolute bottom-0 p-6">
          <h3 className="font-display text-xl mb-1.5" style={{fontWeight: '600', color: '#fff'}}>Commercial Property</h3>
          <p className="text-sm" style={{color: '#E6EAE6'}}>Showrooms, retail and office opportunities.</p>
        </div>
      </div>
    </a>
    <a href="#properties" className="type-card rounded-xl block">
      <div className="aspect-[4/5] relative">
        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=900&auto=format&fit=crop" className="w-full h-full object-cover" alt="City skyline representing property investment growth" />
        <div className="absolute inset-0" style={{background: 'linear-gradient(0deg, rgba(16,22,19,.82) 0%, rgba(16,22,19,.05) 60%)'}}></div>
        <div className="absolute bottom-0 p-6">
          <h3 className="font-display text-xl mb-1.5" style={{fontWeight: '600', color: '#fff'}}>Investment Opportunity</h3>
          <p className="text-sm" style={{color: '#E6EAE6'}}>Strong-location assets with long-term potential.</p>
        </div>
      </div>
    </a>
  </div>
</section>

{/* ============ LOCATION ADVANTAGE ============ */}
<section id="locations" className="plan-frame max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
  <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
    <div className="reveal">
      <h2 className="font-display text-3xl lg:text-4xl leading-[1.1] mb-4" style={{fontWeight: '600'}}>Discover Pune's high-potential markets.</h2>
      <p className="text-[15px] mb-8" style={{color: 'var(--ink-soft)'}}>Tap a micro-market to tell your advisor where you're focused — or ask us to compare a few.</p>
      <div className="flex flex-wrap gap-2.5">
        <button className="market-chip px-4 py-2 rounded-full text-sm">South Pune</button>
        <button className="market-chip px-4 py-2 rounded-full text-sm">NIBM</button>
        <button className="market-chip px-4 py-2 rounded-full text-sm">Kondhwa</button>
        <button className="market-chip px-4 py-2 rounded-full text-sm">Undri</button>
        <button className="market-chip px-4 py-2 rounded-full text-sm">Mohammed Wadi</button>
        <button className="market-chip px-4 py-2 rounded-full text-sm">Wanowrie</button>
        <button className="market-chip px-4 py-2 rounded-full text-sm">Camp</button>
        <button className="market-chip px-4 py-2 rounded-full text-sm">Hadapsar</button>
        <button className="market-chip px-4 py-2 rounded-full text-sm">Kharadi</button>
        <button className="market-chip px-4 py-2 rounded-full text-sm">Viman Nagar</button>
        <button className="market-chip px-4 py-2 rounded-full text-sm">Baner</button>
        <button className="market-chip px-4 py-2 rounded-full text-sm">Balewadi</button>
        <button className="market-chip px-4 py-2 rounded-full text-sm">Wakad</button>
        <button className="market-chip px-4 py-2 rounded-full text-sm">Hinjawadi</button>
      </div>
    </div>

    <div className="reveal aspect-[4/3] rounded-2xl overflow-hidden relative" style={{border: '1px solid var(--line)'}}>
      <img src="/location_bg.jpg" alt="Aerial view of Pune city with residential and commercial development" className="w-full h-full object-cover" />
      <div className="absolute inset-0" style={{background: 'linear-gradient(180deg, rgba(16,22,19,0) 40%, rgba(16,22,19,.5) 100%)'}}></div>
      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white text-sm">
        <span>14 active micro-markets tracked</span>
        <span className="measure-tick" style={{color: '#DDE3DE'}}>Updated weekly</span>
      </div>
    </div>
  </div>
</section>

{/* ============ FEATURED PROJECTS ============ */}
<section id="properties" className="plan-frame max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28" style={{background: 'var(--surface-alt)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)'}}>
  <div className="reveal flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
    <h2 className="font-display text-3xl lg:text-4xl leading-[1.1]" style={{fontWeight: '600'}}>Featured partner projects.</h2>
    <p className="max-w-xs text-sm" style={{color: 'var(--ink-soft)'}}>A sample of current opportunities — new projects are added continuously.</p>
  </div>

  <div className="reveal grid md:grid-cols-3 gap-6">
    <article className="project-card rounded-xl overflow-hidden bg-white">
      <div className="project-img aspect-[4/3]">
        <img src="/ark_tribeca.jpg" className="w-full h-full object-cover" alt="The Ark by Tribeca tower exterior" />
      </div>
      <div className="p-6">
        <span className="inline-block text-xs px-2.5 py-1 rounded-full mb-3" style={{background: 'var(--gold-soft)', color: 'var(--gold)'}}>Featured Partner Project</span>
        <h3 className="font-display text-xl mb-1" style={{fontWeight: '600'}}>The Ark by Tribeca</h3>
        <p className="measure-tick mb-4">Kharadi · Residential · 2 &amp; 3 BHK</p>
        <div className="flex items-center justify-between">
          <span className="font-display text-base" style={{fontWeight: '600'}}>From ₹1.1 Cr</span>
          <a href="https://wa.me/919623818786?text=Hi%2C%20I%20am%20interested%20in%20The%20Ark%20by%20Tribeca.%20Please%20share%20the%20latest%20price%2C%20configurations%20and%20availability." target="_blank" rel="noopener" className="text-sm underline underline-offset-4" style={{color: 'var(--emerald)'}}>Get Latest Price</a>
        </div>
      </div>
    </article>

    <article className="project-card rounded-xl overflow-hidden bg-white">
      <div className="project-img aspect-[4/3]">
        <img src="/orion_business.jpg" className="w-full h-full object-cover" alt="Commercial showroom space exterior" />
      </div>
      <div className="p-6">
        <span className="inline-block text-xs px-2.5 py-1 rounded-full mb-3" style={{background: 'var(--gold-soft)', color: 'var(--gold)'}}>Featured Partner Project</span>
        <h3 className="font-display text-xl mb-1" style={{fontWeight: '600'}}>Orion Business Bay</h3>
        <p className="measure-tick mb-4">Baner · Commercial · Showrooms &amp; Offices</p>
        <div className="flex items-center justify-between">
          <span className="font-display text-base" style={{fontWeight: '600'}}>From ₹68 Lakh</span>
          <a href="https://wa.me/919623818786?text=Hi%2C%20I%20am%20interested%20in%20Orion%20Business%20Bay.%20Please%20share%20the%20latest%20price%2C%20configurations%20and%20availability." target="_blank" rel="noopener" className="text-sm underline underline-offset-4" style={{color: 'var(--emerald)'}}>Get Latest Price</a>
        </div>
      </div>
    </article>

    <article className="project-card rounded-xl overflow-hidden bg-white">
      <div className="project-img aspect-[4/3]">
        <img src="/willow_grove.jpg" className="w-full h-full object-cover" alt="Investment residential villa community" />
      </div>
      <div className="p-6">
        <span className="inline-block text-xs px-2.5 py-1 rounded-full mb-3" style={{background: 'var(--gold-soft)', color: 'var(--gold)'}}>Featured Partner Project</span>
        <h3 className="font-display text-xl mb-1" style={{fontWeight: '600'}}>Willow Grove Residency</h3>
        <p className="measure-tick mb-4">Hinjawadi · Investment · 1, 2 &amp; 3 BHK</p>
        <div className="flex items-center justify-between">
          <span className="font-display text-base" style={{fontWeight: '600'}}>From ₹52 Lakh</span>
          <a href="https://wa.me/919623818786?text=Hi%2C%20I%20am%20interested%20in%20Willow%20Grove%20Residency.%20Please%20share%20the%20latest%20price%2C%20configurations%20and%20availability." target="_blank" rel="noopener" className="text-sm underline underline-offset-4" style={{color: 'var(--emerald)'}}>Get Latest Price</a>
        </div>
      </div>
    </article>
  </div>
</section>

{/* ============ DIRECT CONTACT & ADVISORY ============ */}
<section id="contact" className="plan-frame max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
  <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-start">
    <div className="reveal">
      <div className="measure-tick flex items-center gap-2 mb-4">
        <span className="w-1.5 h-1.5 rounded-full" style={{background: 'var(--emerald)'}}></span>
        Direct Advisory Desk · Verified Partner
      </div>
      <h2 className="font-display text-3xl lg:text-4xl leading-[1.15] mb-4" style={{fontWeight: '600'}}>Looking for the right property in Pune?</h2>
      <p className="text-[15px] mb-8 leading-relaxed" style={{color: 'var(--ink-soft)'}}>Connect with our advisory desk directly via WhatsApp or Phone for immediate project pricing, floor plans, and private site visits across Pune.</p>

      <div className="rounded-xl overflow-hidden aspect-[4/3] relative" style={{border: '1px solid var(--line)'}}>
        <img src="/property_advisor.jpg" alt="Property advisor discussing plans with a client" className="w-full h-full object-cover" />
        <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-lg p-4 border" style={{borderColor: 'var(--line)'}}>
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium" style={{color: 'var(--ink)'}}>Direct Developer Inventory</span>
            <span className="font-semibold" style={{color: 'var(--emerald)'}}>Zero Brokerage</span>
          </div>
          <p className="text-[11px] mt-1" style={{color: 'var(--ink-soft)'}}>Kharadi · Baner · Hinjawadi · NIBM · Undri · Balewadi</p>
        </div>
      </div>
    </div>

    <div className="reveal space-y-4">
      {/* WhatsApp Direct Card */}
      <div className="bg-white rounded-2xl p-6 lg:p-7 transition-all duration-300 hover:shadow-md" style={{border: '1px solid var(--line)'}}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{background: '#EBF9F0', color: 'var(--whatsapp)'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.11c-.24.68-1.41 1.31-1.94 1.35-.5.05-1.02.24-3.39-.71-2.87-1.15-4.71-4.04-4.85-4.23-.14-.19-1.15-1.53-1.15-2.92s.72-2.07.98-2.35c.24-.27.53-.34.7-.34h.5c.16 0 .38-.03.58.44.24.56.79 1.95.86 2.09.07.14.11.31.02.5-.09.19-.14.31-.28.47-.14.16-.29.36-.42.48-.14.14-.28.28-.12.55.16.27.72 1.19 1.55 1.93 1.06.95 1.96 1.25 2.23 1.39.27.14.43.11.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.25.09 1.6.75 1.87.89.27.14.45.2.52.32.07.11.07.65-.17 1.29Z"/></svg>
            </div>
            <div>
              <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-1" style={{background: '#EBF9F0', color: 'var(--emerald)'}}>Instant Response</span>
              <h3 className="font-display text-lg" style={{fontWeight: '600'}}>Chat on WhatsApp</h3>
              <p className="text-xs mt-1" style={{color: 'var(--ink-soft)'}}>Get price sheets, brochure PDFs, and floor plans directly on WhatsApp.</p>
            </div>
          </div>
          <a href="https://wa.me/919623818786?text=Hi%2C%20I%20am%20interested%20in%20exploring%20premium%20property%20opportunities%20in%20Pune.%20Please%20share%20suitable%20projects%2C%20pricing%20and%20availability." target="_blank" rel="noopener" className="btn-whatsapp text-sm px-5 py-3 rounded-full font-medium inline-flex items-center justify-center gap-2 shrink-0">
            Open WhatsApp
          </a>
        </div>
      </div>

      {/* Phone Direct Card */}
      <div className="bg-white rounded-2xl p-6 lg:p-7 transition-all duration-300 hover:shadow-md" style={{border: '1px solid var(--line)'}}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{background: 'var(--emerald-soft)', color: 'var(--emerald)'}}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </div>
            <div>
              <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-1" style={{background: 'var(--surface-alt)', color: 'var(--ink-soft)'}}>Mon – Sat, 9:30 AM – 7:30 PM</span>
              <h3 className="font-display text-lg" style={{fontWeight: '600'}}>Call an Advisor</h3>
              <p className="text-sm font-semibold mt-1" style={{color: 'var(--emerald)'}}>+91 96238 18786</p>
            </div>
          </div>
          <a href="tel:+919623818786" className="btn-outline text-sm px-5 py-3 rounded-full font-medium inline-flex items-center justify-center gap-2 shrink-0">
            Call Desk
          </a>
        </div>
      </div>

      {/* Office & Email Info */}
      <div className="bg-white rounded-2xl p-6 lg:p-7" style={{border: '1px solid var(--line)'}}>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <h4 className="text-xs font-semibold uppercase tracking-wider" style={{color: 'var(--ink-faint)'}}>Advisory Office</h4>
            </div>
            <p className="text-sm" style={{color: 'var(--ink)'}}>Office No. 4, Baner Road,<br />Pune, Maharashtra 411045</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <h4 className="text-xs font-semibold uppercase tracking-wider" style={{color: 'var(--ink-faint)'}}>Direct Email</h4>
            </div>
            <a href="mailto:hello@magicplusproperty.in" className="text-sm underline underline-offset-4" style={{color: 'var(--ink)'}}>hello@magicplusproperty.in</a>
            <p className="text-xs mt-1" style={{color: 'var(--ink-soft)'}}>For developer &amp; investor enquiries</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* ============ TRUST / SERVICE ============ */}
<section className="plan-frame max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28" style={{background: 'var(--surface-alt)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)'}}>
  <div className="reveal mb-12 max-w-lg">
    <h2 className="font-display text-3xl lg:text-4xl leading-[1.1]" style={{fontWeight: '600'}}>Why choose MAGICPLUS PROPERTY?</h2>
  </div>

  <div className="reveal" style={{borderTop: '1px solid var(--line)'}}>
    <div className="grid sm:grid-cols-[1fr_2fr] gap-4 sm:gap-10 py-6" style={{borderBottom: '1px solid var(--line)'}}>
      <h3 className="font-display text-lg" style={{fontWeight: '600'}}>Curated opportunities</h3>
      <p className="text-sm" style={{color: 'var(--ink-soft)'}}>Property options selected according to your specific requirements, not a mass-emailed list.</p>
    </div>
    <div className="grid sm:grid-cols-[1fr_2fr] gap-4 sm:gap-10 py-6" style={{borderBottom: '1px solid var(--line)'}}>
      <h3 className="font-display text-lg" style={{fontWeight: '600'}}>Market knowledge</h3>
      <p className="text-sm" style={{color: 'var(--ink-soft)'}}>Deep understanding of Pune's major residential and commercial micro-markets.</p>
    </div>
    <div className="grid sm:grid-cols-[1fr_2fr] gap-4 sm:gap-10 py-6" style={{borderBottom: '1px solid var(--line)'}}>
      <h3 className="font-display text-lg" style={{fontWeight: '600'}}>Personalized assistance</h3>
      <p className="text-sm" style={{color: 'var(--ink-soft)'}}>Guidance based on your budget, location preference and buying objective.</p>
    </div>
    <div className="grid sm:grid-cols-[1fr_2fr] gap-4 sm:gap-10 py-6" style={{borderBottom: '1px solid var(--line)'}}>
      <h3 className="font-display text-lg" style={{fontWeight: '600'}}>Site visit support</h3>
      <p className="text-sm" style={{color: 'var(--ink-soft)'}}>We schedule and coordinate property visits so you don't have to chase sales offices.</p>
    </div>
    <div className="grid sm:grid-cols-[1fr_2fr] gap-4 sm:gap-10 py-6">
      <h3 className="font-display text-lg" style={{fontWeight: '600'}}>Investment perspective</h3>
      <p className="text-sm" style={{color: 'var(--ink-soft)'}}>Location trajectory and long-term potential weighed alongside price and configuration.</p>
    </div>
  </div>
</section>

{/* ============ FAQ ============ */}
<section id="faq" className="plan-frame max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
  <div className="reveal mb-12 max-w-lg">
    <h2 className="font-display text-3xl lg:text-4xl leading-[1.1]" style={{fontWeight: '600'}}>Common questions.</h2>
  </div>

  <div className="reveal max-w-3xl" style={{borderTop: '1px solid var(--line)'}}>
    <div className="faq-item">
      <button className="faq-q w-full flex items-center justify-between py-5 text-left">
        <span className="text-[15px] font-medium">Which areas of Pune do you cover?</span>
        <span className="faq-icon shrink-0 ml-4">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.6"><path d="M12 5v14M5 12h14"/></svg>
        </span>
      </button>
      <div className="faq-a text-sm" style={{color: 'var(--ink-soft)'}}>South Pune, NIBM, Kondhwa, Undri, Mohammed Wadi, Wanowrie, Camp, Hadapsar, Kharadi, Viman Nagar, Baner, Balewadi, Wakad, Hinjawadi and other emerging micro-markets.</div>
    </div>
    <div className="faq-item">
      <button className="faq-q w-full flex items-center justify-between py-5 text-left">
        <span className="text-[15px] font-medium">Do you deal in residential as well as commercial properties?</span>
        <span className="faq-icon shrink-0 ml-4"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.6"><path d="M12 5v14M5 12h14"/></svg></span>
      </button>
      <div className="faq-a text-sm" style={{color: 'var(--ink-soft)'}}>Yes — residential homes, commercial showrooms and offices, and pure investment opportunities are all part of our portfolio.</div>
    </div>
    <div className="faq-item">
      <button className="faq-q w-full flex items-center justify-between py-5 text-left">
        <span className="text-[15px] font-medium">Can I get current price and availability?</span>
        <span className="faq-icon shrink-0 ml-4"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.6"><path d="M12 5v14M5 12h14"/></svg></span>
      </button>
      <div className="faq-a text-sm" style={{color: 'var(--ink-soft)'}}>Yes — connect with us via call or WhatsApp and an advisor will confirm the latest pricing, floor plans and unit availability immediately.</div>
    </div>
    <div className="faq-item">
      <button className="faq-q w-full flex items-center justify-between py-5 text-left">
        <span className="text-[15px] font-medium">Can I schedule a site visit?</span>
        <span className="faq-icon shrink-0 ml-4"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.6"><path d="M12 5v14M5 12h14"/></svg></span>
      </button>
      <div className="faq-a text-sm" style={{color: 'var(--ink-soft)'}}>Absolutely — we coordinate timing directly with the developer's sales team and can accompany you if you'd like.</div>
    </div>
    <div className="faq-item">
      <button className="faq-q w-full flex items-center justify-between py-5 text-left">
        <span className="text-[15px] font-medium">Can I speak directly with a property advisor?</span>
        <span className="faq-icon shrink-0 ml-4"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.6"><path d="M12 5v14M5 12h14"/></svg></span>
      </button>
      <div className="faq-a text-sm" style={{color: 'var(--ink-soft)'}}>Yes — call or WhatsApp us directly and an advisor will assist you immediately.</div>
    </div>
    <div className="faq-item">
      <button className="faq-q w-full flex items-center justify-between py-5 text-left">
        <span className="text-[15px] font-medium">Do you assist investors?</span>
        <span className="faq-icon shrink-0 ml-4"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.6"><path d="M12 5v14M5 12h14"/></svg></span>
      </button>
      <div className="faq-a text-sm" style={{color: 'var(--ink-soft)'}}>Yes — we regularly work with investors and weigh location trajectory and rental potential alongside price.</div>
    </div>
  </div>
</section>

{/* ============ FINAL CTA ============ */}
<section className="plan-frame relative overflow-hidden py-24 lg:py-32 text-center" style={{borderTop: '1px solid var(--line)'}}>
  <img src="/final_cta_bg.jpg" alt="Warm residential neighborhood in Pune" className="absolute inset-0 w-full h-full object-cover" />
  <div className="absolute inset-0" style={{background: 'linear-gradient(180deg, rgba(249,250,248,.95) 0%, rgba(249,250,248,.9) 50%, rgba(249,250,248,.97) 100%)'}}></div>
  <div className="max-w-2xl mx-auto px-6 reveal relative">
    <h2 className="font-display text-4xl lg:text-5xl leading-[1.05] mb-4" style={{fontWeight: '600'}}>Find your next property opportunity in Pune.</h2>
    <p className="text-sm mb-8 flex items-center justify-center gap-2" style={{color: 'var(--ink-soft)'}}>
      <span>Residential</span><span style={{color: 'var(--line-strong)'}}>·</span><span>Commercial</span><span style={{color: 'var(--line-strong)'}}>·</span><span>Investment</span>
    </p>
    <div className="flex flex-wrap items-center justify-center gap-4">
      <a href="#contact" className="btn-primary px-7 py-3.5 rounded-full text-sm font-medium">Speak with an Advisor</a>
      <a href="https://wa.me/919623818786?text=Hi%2C%20I%20am%20interested%20in%20exploring%20premium%20property%20opportunities%20in%20Pune.%20Please%20share%20suitable%20projects%2C%20pricing%20and%20availability." target="_blank" rel="noopener" className="btn-whatsapp px-7 py-3.5 rounded-full text-sm font-medium flex items-center gap-2">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.11c-.24.68-1.41 1.31-1.94 1.35-.5.05-1.02.24-3.39-.71-2.87-1.15-4.71-4.04-4.85-4.23-.14-.19-1.15-1.53-1.15-2.92s.72-2.07.98-2.35c.24-.27.53-.34.7-.34h.5c.16 0 .38-.03.58.44.24.56.79 1.95.86 2.09.07.14.11.31.02.5-.09.19-.14.31-.28.47-.14.16-.29.36-.42.48-.14.14-.28.28-.12.55.16.27.72 1.19 1.55 1.93 1.06.95 1.96 1.25 2.23 1.39.27.14.43.11.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.25.09 1.6.75 1.87.89.27.14.45.2.52.32.07.11.07.65-.17 1.29Z"/></svg>
        Chat on WhatsApp
      </a>
    </div>
  </div>
</section>

{/* ============ FOOTER ============ */}
<footer className="plan-frame max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-10" style={{borderTop: '1px solid var(--line)'}}>
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
    <div>
      <img src="logo.png" alt="MagicPlus Property Logo" className="h-8 w-auto mb-4" />
      <p className="text-sm max-w-[220px]" style={{color: 'var(--ink-soft)'}}>Premium real estate advisory and property investment solutions in Pune.</p>
    </div>
    <div>
      <p className="text-sm font-medium mb-4">Navigate</p>
      <ul className="space-y-3 text-sm" style={{color: 'var(--ink-soft)'}}>
        <li><a href="#properties" className="hover:text-[var(--ink)]">Projects</a></li>
        <li><a href="#why-us" className="hover:text-[var(--ink)]">Why Us</a></li>
        <li><a href="#locations" className="hover:text-[var(--ink)]">Locations</a></li>
        <li><a href="#faq" className="hover:text-[var(--ink)]">FAQ</a></li>
        <li><a href="#contact" className="hover:text-[var(--ink)]">Contact</a></li>
      </ul>
    </div>
    <div>
      <p className="text-sm font-medium mb-4">Contact</p>
      <ul className="space-y-3 text-sm" style={{color: 'var(--ink-soft)'}}>
        <li>Office No. 4, Baner Road, Pune 411045</li>
        <li>+91 96238 18786</li>
        <li>hello@magicplusproperty.in</li>
      </ul>
    </div>
    <div>
      <p className="text-sm font-medium mb-4">Follow</p>
      <ul className="space-y-3 text-sm" style={{color: 'var(--ink-soft)'}}>
        <li><a href="https://www.facebook.com/profile.php/?id=100075676785784" target="_blank" rel="noopener" className="hover:text-[var(--ink)]">Facebook</a></li>
        <li><a href="https://www.instagram.com/magicplusproperty/" target="_blank" rel="noopener" className="hover:text-[var(--ink)]">Instagram</a></li>
        <li><a href="https://www.linkedin.com/company/magicplus-property/?originalSubdomain=in" target="_blank" rel="noopener" className="hover:text-[var(--ink)]">LinkedIn</a></li>
      </ul>
    </div>
  </div>

  <div className="py-6 text-xs" style={{borderTop: '1px solid var(--line)', color: 'var(--ink-faint)'}}>
    <p className="mb-3">MAGICPLUS PROPERTY is an independent real estate advisory and channel-partner business. We are not the developer, builder or promoter of any project featured on this page; all project details, pricing and RERA registration numbers should be independently verified with the respective developer before making any decision.</p>
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <p>© 2026 MAGICPLUS PROPERTY. All rights reserved.</p>
      <div className="flex gap-6">
        <a href="#" className="hover:text-[var(--ink)]">Privacy Policy</a>
        <a href="#" className="hover:text-[var(--ink)]">Terms &amp; Conditions</a>
      </div>
    </div>
  </div>
</footer>

{/* ============ FLOATING WHATSAPP ============ */}
<a id="waFloat" href="https://wa.me/919623818786?text=Hi%2C%20I%20am%20interested%20in%20exploring%20premium%20property%20opportunities%20in%20Pune.%20Please%20share%20suitable%20projects%2C%20pricing%20and%20availability." target="_blank" rel="noopener"
   className="btn-whatsapp fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center" aria-label="Chat on WhatsApp">
  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.11c-.24.68-1.41 1.31-1.94 1.35-.5.05-1.02.24-3.39-.71-2.87-1.15-4.71-4.04-4.85-4.23-.14-.19-1.15-1.53-1.15-2.92s.72-2.07.98-2.35c.24-.27.53-.34.7-.34h.5c.16 0 .38-.03.58.44.24.56.79 1.95.86 2.09.07.14.11.31.02.5-.09.19-.14.31-.28.47-.14.16-.29.36-.42.48-.14.14-.28.28-.12.55.16.27.72 1.19 1.55 1.93 1.06.95 1.96 1.25 2.23 1.39.27.14.43.11.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.25.09 1.6.75 1.87.89.27.14.45.2.52.32.07.11.07.65-.17 1.29Z"/></svg>
</a>




    </div>
  );
}

export default App;

