import type { Language, PageKind, RouteState } from '../types/studio';

export const SUPPORTED_LANGUAGES: readonly Language[] = ['en', 'fr', 'ar'] as const;
export const DEFAULT_LANGUAGE: Language = 'en';

export function isSupportedLanguage(value: string | null | undefined): value is Language {
  return value === 'en' || value === 'fr' || value === 'ar';
}

export function getDirection(lang: Language): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function parseRoute(pathname: string, fallbackLang: Language = DEFAULT_LANGUAGE): RouteState {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);

  let lang: Language = fallbackLang;
  let rest = parts;

  if (parts.length > 0 && isSupportedLanguage(parts[0])) {
    lang = parts[0];
    rest = parts.slice(1);
  }

  if (rest.length === 0) {
    return { lang, page: 'home' };
  }

  const [section, slug] = rest;

  if (section === 'services') {
    return slug ? { lang, page: 'service-detail', slug } : { lang, page: 'services' };
  }
  if (section === 'portfolio') {
    return slug ? { lang, page: 'project-detail', slug } : { lang, page: 'portfolio' };
  }
  if (section === 'order') {
    return { lang, page: 'order', slug };
  }
  if (section === 'contact') {
    return { lang, page: 'contact' };
  }

  return { lang, page: 'home' };
}

export function buildPath(lang: Language, page: PageKind, slug?: string): string {
  const base = `/${lang}`;
  switch (page) {
    case 'home':
      return base;
    case 'services':
      return `${base}/services`;
    case 'service-detail':
      return slug ? `${base}/services/${encodeURIComponent(slug)}` : `${base}/services`;
    case 'portfolio':
      return `${base}/portfolio`;
    case 'project-detail':
      return slug ? `${base}/portfolio/${encodeURIComponent(slug)}` : `${base}/portfolio`;
    case 'order':
      return `${base}/order`;
    case 'contact':
      return `${base}/contact`;
  }
}

export function switchLanguageInPath(pathname: string, targetLang: Language): string {
  const parsed = parseRoute(pathname, targetLang);
  return buildPath(targetLang, parsed.page, parsed.slug);
}
