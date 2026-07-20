import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { EDITION_ZERO_ACTION, PRIMARY_NAV } from '../contracts/release1';
import { useTheme } from '../contexts/ThemeContext';
import BrandAsset from './release1/BrandAsset';

export default function NavBar() {
  const router = useRouter();
  const { theme, texture, toggleTheme, toggleTexture } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [router.pathname]);

  return (
    <header className="pf-site-header">
      <nav className="pf-primary-nav" aria-label="Primary navigation">
        <Link href="/" className="pf-wordmark" aria-label="Paradox Foundry home">
          <BrandAsset kind="foundry" compact />
          <span>Paradox Foundry</span>
        </Link>
        <button className="pf-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-links" onClick={() => setMenuOpen((value) => !value)}>
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <div className="pf-nav-links" id="primary-links" data-open={menuOpen ? 'true' : 'false'}>
          {PRIMARY_NAV.map((link) => {
            const isCurrent = router.pathname === link.href;
            return (
              <Link key={link.href} href={link.href} aria-current={isCurrent ? 'page' : undefined}>
                {link.label}
              </Link>
            );
          })}
        </div>
        <div className="pf-nav-actions">
          <Link href={EDITION_ZERO_ACTION.href} className="pf-edition-action">
            {EDITION_ZERO_ACTION.label}
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="pf-theme-toggle"
            aria-pressed={theme === 'light'}
            aria-label={`Use ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? 'Light' : 'Dark'}
          </button>
          <button
            type="button"
            onClick={toggleTexture}
            className="pf-theme-toggle"
            aria-pressed={texture === 'reduced'}
            aria-label={`${texture === 'reduced' ? 'Restore' : 'Reduce'} decorative texture`}
          >
            {texture === 'reduced' ? 'Texture off' : 'Texture on'}
          </button>
        </div>
      </nav>
    </header>
  );
}
