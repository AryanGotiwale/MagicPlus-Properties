import React, { useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

function Layout() {
  const location = useLocation();

  useEffect(() => {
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

    return () => {
      menuBtn?.removeEventListener('click', handleMenu);
      mobileLinks.forEach(a => a.removeEventListener('click', handleLinkClick));
    };
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  return (
    <div className="antialiased flex flex-col min-h-screen">
      {/* ============ NAV ============ */}
      <nav id="nav" className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="MagicPlus Property Logo" className="h-10 w-auto" />
            <div className="font-display text-xl leading-none" style={{fontWeight: '600'}}>
              MAGICPLUS<span style={{color: 'var(--emerald)'}}>+</span>
              <span className="block text-[10px] tracking-[0.12em] mt-0.5" style={{fontFamily: '\'Inter\',sans-serif', color: 'var(--ink-faint)', fontWeight: '600'}}>PROPERTY</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-9 text-[14px]">
            {isHome ? (
              <>
                <a href="#properties" className="nav-link">Projects</a>
                <a href="#why-us" className="nav-link">Why Us</a>
                <a href="#locations" className="nav-link">Locations</a>
                <a href="#faq" className="nav-link">FAQ</a>
                <a href="#contact" className="nav-link">Contact</a>
              </>
            ) : (
              <Link to="/" className="nav-link">Home</Link>
            )}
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
            {isHome ? (
              <>
                <a href="#properties" className="nav-link">Projects</a>
                <a href="#why-us" className="nav-link">Why Us</a>
                <a href="#locations" className="nav-link">Locations</a>
                <a href="#faq" className="nav-link">FAQ</a>
                <a href="#contact" className="nav-link">Contact</a>
              </>
            ) : (
              <Link to="/" className="nav-link">Home</Link>
            )}
            
            <div className="flex gap-3 mt-2">
              <a href="tel:+919623818786" className="flex-1 text-center text-sm px-4 py-3 rounded-full btn-outline">Call Now</a>
              <a href="https://wa.me/919623818786" target="_blank" rel="noopener" className="flex-1 text-center btn-whatsapp text-sm px-4 py-3 rounded-full font-medium">WhatsApp</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-[72px]">
        <Outlet />
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="plan-frame max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-10 w-full mt-auto" style={{borderTop: '1px solid var(--line)'}}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <img src="/logo.png" alt="MagicPlus Property Logo" className="h-8 w-auto mb-4" />
            <p className="text-sm max-w-[220px]" style={{color: 'var(--ink-soft)'}}>Premium real estate advisory and property investment solutions in Pune.</p>
          </div>
          <div>
            <p className="text-sm font-medium mb-4">Navigate</p>
            <ul className="space-y-3 text-sm" style={{color: 'var(--ink-soft)'}}>
              {isHome ? (
                <>
                  <li><a href="#properties" className="hover:text-[var(--ink)]">Projects</a></li>
                  <li><a href="#why-us" className="hover:text-[var(--ink)]">Why Us</a></li>
                  <li><a href="#locations" className="hover:text-[var(--ink)]">Locations</a></li>
                  <li><a href="#faq" className="hover:text-[var(--ink)]">FAQ</a></li>
                  <li><a href="#contact" className="hover:text-[var(--ink)]">Contact</a></li>
                </>
              ) : (
                <li><Link to="/" className="hover:text-[var(--ink)]">Home</Link></li>
              )}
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
              <Link to="/privacy-policy" className="hover:text-[var(--ink)]">Privacy Policy</Link>
              <Link to="/terms-conditions" className="hover:text-[var(--ink)]">Terms &amp; Conditions</Link>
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

export default Layout;
