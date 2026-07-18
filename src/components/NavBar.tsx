import Link from 'next/link';
import { useRouter } from 'next/router';
import { EDITION_ZERO_ACTION, PRIMARY_NAV } from '../contracts/release1';
import { useTheme } from '../contexts/ThemeContext';

export default function NavBar() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="pf-site-header">
      <nav className="pf-primary-nav" aria-label="Primary navigation">
        <Link href="/" className="pf-wordmark" aria-label="Paradox Foundry home">
          Paradox Foundry
        </Link>
        <div className="pf-nav-links">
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
        </div>
      </nav>
    </header>
  );
}
