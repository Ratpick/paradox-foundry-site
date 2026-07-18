import React from 'react';
import Link from 'next/link';
import NavBar from './NavBar';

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
        <p>© {new Date().getFullYear()} Paradox Foundry</p>
        <Link href="/privacy">Privacy</Link>
      </footer>
    </div>
  );
};

export default Layout;
