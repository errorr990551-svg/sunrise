import React, { lazy, Suspense, useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import EnquiryModal from './EnquiryModal';
import { categoriesData } from '../data/categoriesData';
import { PHONE, PHONE_HREF, whatsappLink } from '../site';

// Holds every product, so it is only downloaded when someone opens the menu
const MegaMenu = lazy(() => import('./MegaMenu'));

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileProductExpand, setMobileProductExpand] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState('Stainless Steel Pipe Nipples');
  
  const navProductRef = useRef(null);
  const closeTimeoutRef = useRef(null);
  const location = useLocation();

  // Close the menus on route change
  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Handle outside click to close mega menu
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navProductRef.current && !navProductRef.current.contains(event.target)) {
        setMegaMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  // While the small-screen menu covers the page: no scrolling behind it, and Escape closes it
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const closeOnEscape = (event) => event.key === 'Escape' && setMobileMenuOpen(false);
    const wideScreen = window.matchMedia('(min-width: 1200px)');
    const closeWhenWide = () => wideScreen.matches && setMobileMenuOpen(false);
    document.body.classList.add('menu-open');
    document.addEventListener('keydown', closeOnEscape);
    wideScreen.addEventListener('change', closeWhenWide);
    return () => {
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', closeOnEscape);
      wideScreen.removeEventListener('change', closeWhenWide);
    };
  }, [mobileMenuOpen]);

  // On a product or category page the quote is for that page's product
  const openQuote = () => {
    const current = location.pathname.startsWith('/product') && document.querySelector('.breadcrumbs [aria-current]')?.textContent;
    setQuoteProduct(current && current !== 'Products' ? current : 'Stainless Steel Pipe Nipples');
    closeMenus();
    setIsQuoteModalOpen(true);
  };

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    setMegaMenuOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 250);
  };

  const toggleMegaMenuClick = (e) => {
    e.preventDefault();
    setMegaMenuOpen(prev => !prev);
  };

  const closeMenus = () => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <aside className="top-bar">
        <div className="container">
          <div className="top-bar-left">
            <span className="top-bar-item"><strong>QMS 9001:2015 Certified</strong></span>
            <span className="top-bar-item top-highlight">Raw to Ready All Here — Ahmedabad Works</span>
          </div>
          <div className="top-bar-right">
            <a href="tel:+916264131446" className="top-bar-link">+91 62641 31446</a>
            <a href="mailto:info@sunrise.industries" className="top-bar-link">info@sunrise.industries</a>
          </div>
        </div>
      </aside>

      {/* Main Header Navigation */}
      <header className="main-header">
        <div className="container navbar">
          <Link to="/" className="nav-brand" onClick={closeMenus}>
            <img src="/assets/images/logo.svg" alt="Sunrise Industries, SS nipple manufacturer in Ahmedabad" width="260" height="52" />
          </Link>

          <nav id="main-menu" className={`nav-menu ${mobileMenuOpen ? 'is-active' : ''}`}>
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              onClick={closeMenus}
            >
              Home
            </Link>

            <Link 
              to="/about-us" 
              className={`nav-link ${location.pathname === '/about-us' ? 'active' : ''}`}
              onClick={closeMenus}
            >
              About Us
            </Link>

            {/* Desktop Mega Menu Dropdown Container */}
            <div 
              className={`nav-item-dropdown ${megaMenuOpen ? 'is-open' : ''}`}
              ref={navProductRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button 
                type="button"
                className={`nav-link nav-dropdown-btn ${location.pathname.startsWith('/product') ? 'active' : ''}`}
                onClick={toggleMegaMenuClick}
                aria-expanded={megaMenuOpen}
              >
                <span>Products</span>
                <svg className={`dropdown-caret ${megaMenuOpen ? 'rotated' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>

              {/* Desktop Mega Dropdown */}
              {megaMenuOpen && (
                <Suspense fallback={null}>
                  <MegaMenu isOpen onClose={() => setMegaMenuOpen(false)} />
                </Suspense>
              )}
            </div>

            {/* Mobile Accordion for Products */}
            {mobileMenuOpen && (
              <div className="mobile-product-accordion">
                <button 
                  type="button" 
                  className="mobile-accordion-toggle"
                  onClick={() => setMobileProductExpand(!mobileProductExpand)}
                  aria-expanded={mobileProductExpand}
                >
                  <span>Products</span>
                  <span aria-hidden="true">{mobileProductExpand ? '−' : '+'}</span>
                </button>
                {mobileProductExpand && (
                  <div className="mobile-accordion-body">
                    <Link to="/products" className="mobile-sublink" onClick={closeMenus}>All products &rarr;</Link>
                    {categoriesData.map(cat => (
                      <Link 
                        key={cat.slug} 
                        to={cat.url} 
                        className="mobile-sublink"
                        onClick={closeMenus}
                      >
                        {cat.name} &rarr;
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            <Link 
              to="/market-area" 
              className={`nav-link ${location.pathname === '/market-area' ? 'active' : ''}`}
              onClick={closeMenus}
            >
              Market Area
            </Link>
            
            <Link
              to="/bulk-orders"
              className={`nav-link ${location.pathname === '/bulk-orders' ? 'active' : ''}`}
              onClick={closeMenus}
            >
              Bulk Orders
            </Link>

            <Link to="/product-category/ss-nipples#size-chart" className="nav-link" onClick={closeMenus}>
              Size Chart
            </Link>

            <Link
              to="/contact-us"
              className={`nav-link ${location.pathname === '/contact-us' ? 'active' : ''}`}
              onClick={closeMenus}
            >
              Contact Us
            </Link>

            {mobileMenuOpen && (
              <div className="mobile-menu-contact">
                <a href={PHONE_HREF} className="btn btn-outline">Call {PHONE}</a>
                <a href={whatsappLink('Hi Sunrise Industries, I need a quote.')} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">WhatsApp Us</a>
              </div>
            )}
          </nav>

          <div className="nav-actions">
            <button 
              type="button" 
              className="btn btn-primary btn-sm nav-quote-btn" 
              onClick={openQuote}
              aria-label="Get a quote"
              aria-haspopup="dialog"
            >
              <span><span className="nav-quote-long">Get a </span>Quote<span className="nav-quote-arrow"> &rarr;</span></span>
            </button>
          </div>

          <button
            type="button"
            className="mobile-toggle"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="main-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg viewBox="0 0 100 80" width="24" height="24">
              {mobileMenuOpen
                ? <path d="M20 10l60 60M80 10L20 70" stroke="currentColor" strokeWidth="11" strokeLinecap="round" />
                : <path d="M6 10h88M6 40h88M6 70h88" stroke="currentColor" strokeWidth="11" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </header>

      {/* Global RFQ Quote Modal */}
      <EnquiryModal 
        isOpen={isQuoteModalOpen} 
        onClose={() => setIsQuoteModalOpen(false)} 
        productName={quoteProduct}
      />
    </>
  );
}
