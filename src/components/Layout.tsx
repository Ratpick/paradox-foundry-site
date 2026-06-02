import React, { useEffect } from 'react';
import Head from 'next/head';
import NavBar from './NavBar';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title = 'Paradox Foundry', description = 'Exploring the boundaries of reality and imagination' }) => {
  // Keep the shell in English while multilingual routing is dormant.
  useEffect(() => {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text transition-colors duration-300">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <NavBar />
      
      <main className="pt-20">
        {children}
      </main>
      
      <footer className="bg-brand-surface/80 backdrop-blur-sm border-t border-brand-border-gold/40 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-brand-link/70">
            <p>© {new Date().getFullYear()} Paradox Foundry. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
