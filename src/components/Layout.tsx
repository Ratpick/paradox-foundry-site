import React from 'react';
import Link from 'next/link';
import NavBar from './NavBar';
import BrandAsset from './release1/BrandAsset';
import Tessellation from './release1/Tessellation';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text" data-surface-class="surface-base">
      <a className="pf-skip-link" href="#main-content">Skip to content</a>
      <NavBar />
      <main id="main-content">
        {children}
      </main>
      <footer className="pf-site-footer" data-surface-class="surface-footer">
        <Tessellation id="footer" />
        <div className="pf-footer-inner">
          <div className="pf-footer-identity"><BrandAsset kind="foundry" compact /><p>© {new Date().getFullYear()} Paradox Foundry<br /><small>Visual implementation candidate · not publication-approved</small></p></div>
          <Link href="/privacy">Privacy</Link>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
