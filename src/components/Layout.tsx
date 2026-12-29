import React from 'react';
import {NavLink, Link} from 'react-router-dom';
import {BookOpen, Compass, Home, HelpCircle, BookmarkCheck, Globe} from 'lucide-react';
import {useSafari} from '../context/SafariContext';
import {UI_COPY, t} from '../i18n/translations';
import {OfflineBanner} from './OfflineBanner';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({children}) => {
  const {lang, toggleLang} = useSafari();

  const desktopLinks = [
    {to: '/zones', label: t(UI_COPY.nav.zones, lang)},
    {to: '/wildlife', label: t(UI_COPY.nav.wildlife, lang)},
    {to: '/conservation', label: t(UI_COPY.nav.conservation, lang)},
    {to: '/quiz', label: t(UI_COPY.nav.quiz, lang)},
    {to: '/passport', label: t(UI_COPY.nav.passport, lang)},
  ];

  const mobileTabs = [
    {to: '/', label: t(UI_COPY.nav.home, lang), icon: Home, end: true},
    {to: '/zones', label: t(UI_COPY.nav.zones, lang), icon: Compass},
    {to: '/wildlife', label: t(UI_COPY.nav.wildlife, lang), icon: BookOpen},
    {to: '/quiz', label: t(UI_COPY.nav.quiz, lang), icon: HelpCircle},
    {to: '/passport', label: t(UI_COPY.nav.passport, lang), icon: BookmarkCheck},
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4EC] text-[#252B27]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#102B25] focus:text-[#F6F4EC] focus:px-4 focus:py-2 focus:rounded-lg"
      >
        {t(UI_COPY.common.skipToContent, lang)}
      </a>

      <OfflineBanner />

      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#F6F4EC]/95 backdrop-blur-md border-b border-[#E7DFCE] h-14 sm:h-16 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line wordmark only */}
          <Link
            to="/"
            className="font-editorial text-lg sm:text-xl font-semibold tracking-tight text-[#102B25] whitespace-nowrap shrink-0"
          >
            {t(UI_COPY.appName, lang)}
          </Link>

          {/* Zone 2: 5 concise single-line nav links (desktop) */}
          <nav
            aria-label={lang === 'en' ? 'Primary navigation' : 'मुख्य नेविगेशन'}
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#252B27]/75"
          >
            {desktopLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({isActive}) =>
                  `py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#102B25] border-[#C6A66B] font-semibold'
                      : 'border-transparent hover:text-[#102B25] hover:border-[#819783]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (Language switcher) */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label={
              lang === 'en' ? 'Switch language to Hindi' : 'भाषा अंग्रेज़ी में बदलें'
            }
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg border border-[#102B25]/20 text-xs sm:text-sm font-medium text-[#102B25] hover:bg-[#E7DFCE]/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-4 h-4 text-[#173D32]" aria-hidden="true" />
            <span>{lang === 'en' ? 'हिन्दी' : 'English'}</span>
          </button>
        </div>
      </header>

      <main
        id="main-content"
        className="flex-1 w-full pb-20 md:pb-0 animate-safari-in"
      >
        {children}
      </main>

      {/* Quiet Editorial Footer (responsive on mobile & desktop) */}
      <footer className="border-t border-[#E7DFCE] bg-[#EFEBE0] mt-14 pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 md:gap-6">
          <div className="max-w-lg">
            <p className="font-editorial text-lg text-[#102B25]">
              {t(UI_COPY.appFullTitle, lang)}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#252B27]/75">
              {t(UI_COPY.welcome.disclaimer, lang)}
            </p>
            <p className="mt-2 text-xs font-medium text-[#102B25]/85">
              {lang === 'en' ? 'Developed by Priyajeet Raj' : 'प्रियाजीत राज द्वारा विकसित · Developed by Priyajeet Raj'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#102B25]">
            <Link to="/zones" className="py-1 hover:underline whitespace-nowrap">
              {t(UI_COPY.nav.zones, lang)}
            </Link>
            <Link to="/wildlife" className="py-1 hover:underline whitespace-nowrap">
              {t(UI_COPY.nav.wildlife, lang)}
            </Link>
            <Link to="/conservation" className="py-1 hover:underline whitespace-nowrap">
              {t(UI_COPY.nav.conservation, lang)}
            </Link>
            <Link to="/about" className="py-1 hover:underline whitespace-nowrap">
              {t(UI_COPY.nav.about, lang)}
            </Link>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Thumb-Zone Tab Bar (58px tall — well below 15% cap) */}
      <nav
        aria-label={lang === 'en' ? 'Mobile navigation' : 'मोबाइल नेविगेशन'}
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F6F4EC]/95 backdrop-blur-md border-t border-[#E7DFCE] pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-[58px]">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                className={({isActive}) =>
                  `flex flex-col items-center justify-center min-h-[44px] py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#102B25] font-semibold'
                      : 'text-[#252B27]/60 hover:text-[#102B25]'
                  }`
                }
              >
                {({isActive}) => (
                  <>
                    <Icon
                      className={`w-5 h-5 mb-0.5 ${isActive ? 'text-[#173D32]' : ''}`}
                      strokeWidth={isActive ? 2.2 : 1.75}
                      aria-hidden="true"
                    />
                    <span className="truncate max-w-[68px]">{tab.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
