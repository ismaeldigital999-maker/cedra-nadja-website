import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import type { Language, PageKind } from '../types/studio';
import { UI_COPY } from '../config/studioConfig';
import { SUPPORTED_LANGUAGES } from '../utils/routing';
import { buildServiceInquiryUrl } from '../utils/whatsapp';
import { StudioLogo } from './StudioLogo';
import { OrnamentalCircleButton, OrnamentalCircleLink, OrnamentalPillButton } from './OrnamentalButtons';

interface HeaderProps {
  lang: Language;
  currentPage: PageKind;
  onNavigate: (page: PageKind, slug?: string) => void;
  onSwitchLanguage: (targetLang: Language) => void;
}

export function Header({ lang, currentPage, onNavigate, onSwitchLanguage }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const copy = UI_COPY[lang];
  const whatsappHref = buildServiceInquiryUrl(copy.whatsapp);

  const navItems: { page: PageKind; label: string }[] = [
    { page: 'home', label: copy.nav.home },
    { page: 'services', label: copy.nav.services },
    { page: 'portfolio', label: copy.nav.portfolio },
    { page: 'contact', label: copy.nav.contact },
  ];

  const handleNav = (page: PageKind) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6C5B1]/20 bg-[#4A0E17]/82 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <a
          href={`/${lang}`}
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          aria-label="CEDRA NADJA"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6C5B1] rounded-full px-1"
        >
          <StudioLogo size="md" />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive =
              currentPage === item.page ||
              (item.page === 'services' && currentPage === 'service-detail') ||
              (item.page === 'portfolio' && currentPage === 'project-detail');
            return (
              <a
                key={item.page}
                href={`/${lang}${item.page === 'home' ? '' : `/${item.page}`}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.page);
                }}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#F7F2EA]' : 'text-[#D8BFC3] hover:text-[#F7F2EA]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0.5 h-px bg-[#D6C5B1]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions: Language Switcher + WhatsApp Circle + Start Project Pill */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={copy.nav.langSwitchAria}
            className="flex items-center gap-1 sm:gap-1.5"
          >
            {SUPPORTED_LANGUAGES.map((code) => (
              <OrnamentalCircleButton
                key={code}
                active={lang === code}
                onClick={() => onSwitchLanguage(code)}
                aria-label={`${copy.nav.langSwitchAria}: ${code.toUpperCase()}`}
                aria-pressed={lang === code}
              >
                {code.toUpperCase()}
              </OrnamentalCircleButton>
            ))}
          </div>

          <div className="hidden sm:inline-flex">
            <OrnamentalCircleLink
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.nav.whatsappAria}
            >
              <MessageCircle className="h-4 w-4 text-[#D6C5B1]" />
            </OrnamentalCircleLink>
          </div>

          <div className="hidden lg:inline-flex">
            <OrnamentalPillButton
              variant="primary"
              onClick={() => handleNav('order')}
              className="!px-5"
            >
              {copy.nav.startProject}
            </OrnamentalPillButton>
          </div>

          <div className="lg:hidden">
            <OrnamentalCircleButton
              aria-label={menuOpen ? copy.nav.menuCloseAria : copy.nav.menuOpenAria}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </OrnamentalCircleButton>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#D6C5B1]/20 bg-[#3B0A12]/96 px-5 py-6">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.page}
                href={`/${lang}${item.page === 'home' ? '' : `/${item.page}`}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.page);
                }}
                className="flex min-h-[44px] items-center justify-between rounded-full border border-[#D6C5B1]/25 px-5 py-2.5 text-base font-medium text-[#F7F2EA] hover:border-[#D6C5B1]/70"
              >
                <span>{item.label}</span>
              </a>
            ))}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <OrnamentalPillButton
                variant="primary"
                onClick={() => handleNav('order')}
                className="flex-1"
              >
                {copy.nav.startProject}
              </OrnamentalPillButton>
              <OrnamentalCircleLink
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.nav.whatsappAria}
              >
                <MessageCircle className="h-5 w-5 text-[#D6C5B1]" />
              </OrnamentalCircleLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
