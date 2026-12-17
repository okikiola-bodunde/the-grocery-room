import { useEffect } from 'react';
import { AnnouncementBar, ClosingSection, HeroSection, HowItWorksSection, OfferSection, RetailerSection, SiteFooter, SiteHeader } from './components/Sections.jsx';
import PackageSection from './components/PackageSection.jsx';
import './styles.css';

export default function App() {
  useEffect(() => {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    const closeMenu = () => {
      nav?.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    };
    const onToggle = () => {
      const open = nav?.classList.toggle('open') ?? false;
      toggle?.setAttribute('aria-expanded', String(open));
      toggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle?.addEventListener('click', onToggle);
    nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    return () => {
      toggle?.removeEventListener('click', onToggle);
      nav?.querySelectorAll('a').forEach((link) => link.removeEventListener('click', closeMenu));
    };
  }, []);

  return <><AnnouncementBar /><SiteHeader /><main id="top"><HeroSection /><OfferSection /><PackageSection /><RetailerSection /><HowItWorksSection /><ClosingSection /></main><SiteFooter /></>;
}
