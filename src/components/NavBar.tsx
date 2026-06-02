import React from 'react';
import Link from 'next/link';
import { languageOptions } from '../utils/i18n';
import { LocalizedContent } from '../types/i18n';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

type NavLink = {
  name: LocalizedContent;
  href: string;
};

// Navigation links with translations
const navLinks: NavLink[] = [
  { 
    name: {
      en: 'Principia Paradoxica',
      fr: 'Principia Paradoxica',
      es: 'Principia Paradoxica',
      ar: 'برينسيبيا بارادوكسيكا'
    }, 
    href: '/principia' 
  },
  { 
    name: {
      en: 'Our Research',
      fr: 'Notre Recherche',
      es: 'Nuestra Investigación',
      ar: 'بحثنا'
    }, 
    href: '/research' 
  },
  { 
    name: {
      en: 'The Paradox Engine',
      fr: 'Le Moteur du Paradoxe',
      es: 'El Motor de la Paradoja',
      ar: 'محرك المفارقة'
    }, 
    href: '/engine' 
  },
  { 
    name: {
      en: 'Constructing Consciousness',
      fr: 'Construire la Conscience',
      es: 'Construyendo Conciencia',
      ar: 'بناء الوعي'
    }, 
    href: '/magazine' 
  },
  { 
    name: {
      en: 'Ecosystem',
      fr: 'Écosystème',
      es: 'Ecosistema',
      ar: 'النظام البيئي'
    }, 
    href: '/ecosystem' 
  },
  { 
    name: {
      en: 'Engage',
      fr: 'Engagez-vous',
      es: 'Participa',
      ar: 'انضم إلينا'
    }, 
    href: '/engage' 
  },
];

const NavBar = () => {
  const { currentLanguage, setCurrentLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  // Helper function to get translated text
  const t = (content: LocalizedContent): string => {
    return content[currentLanguage] || content.en || '';
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-brand-bg/95 backdrop-blur-sm shadow-lg border-b border-brand-border-gold/40 py-4 px-6 sm:px-8 lg:px-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="text-3xl font-bold text-brand-heading hover:text-brand-link-hover transition-colors">
          Paradox Foundry
        </Link>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className="text-lg font-medium text-brand-heading hover:text-brand-text relative group transition-colors"
            >
              {t(link.name)}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-action transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="flex items-center gap-2 rounded-full border border-brand-border-gold/70 bg-brand-surface/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-link transition-colors hover:border-brand-action hover:text-brand-link-hover"
          aria-pressed={theme === 'light'}
          aria-label="Toggle light mode"
        >
          <span className={`h-3 w-3 rounded-full border border-brand-action transition-colors ${theme === 'light' ? 'bg-brand-action' : 'bg-transparent'}`}></span>
          {theme === 'light' ? 'Light' : 'Dark'}
        </button>

        {/* Language selector is intentionally dormant pending a dedicated i18n repair pass. */}
        <div className="relative group hidden">
          <button
            className="flex items-center px-4 py-2 bg-brand-raised text-brand-text-dim rounded-full text-sm font-medium hover:bg-brand-surface transition-colors"
            aria-haspopup="true"
            aria-expanded="true"
          >
            <span className="mr-2">{currentLanguage.toUpperCase()}</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div className="absolute right-0 mt-2 w-32 bg-brand-raised rounded-lg shadow-xl py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
            {languageOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setCurrentLanguage(option.value)}
                className={`block w-full text-left px-4 py-2 text-sm ${
                  currentLanguage === option.value 
                    ? 'bg-brand-action text-brand-action-text' 
                    : 'text-brand-text hover:bg-brand-surface'
                }`}
                dir={option.dir}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
