import { useCallback, useEffect, useState } from 'react';
import type { Language, OrderFormData, PageKind, RouteState, ServiceId } from './types/studio';
import { UI_COPY } from './config/studioConfig';
import {
  buildPath,
  DEFAULT_LANGUAGE,
  getDirection,
  isSupportedLanguage,
  parseRoute,
  switchLanguageInPath,
} from './utils/routing';
import { createInitialOrderForm } from './utils/formValidation';
import { SilkBackdrop } from './components/SilkBackdrop';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ServicesView } from './components/ServicesView';
import { PortfolioView } from './components/PortfolioView';
import { ContactView } from './components/ContactView';
import { OrderFormView } from './components/OrderFormView';

const LANG_STORAGE_KEY = 'cedra_nadja_lang';

function resolveInitialRoute(): RouteState {
  if (typeof window === 'undefined') {
    return { lang: DEFAULT_LANGUAGE, page: 'home' };
  }

  let savedLang: Language = DEFAULT_LANGUAGE;
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isSupportedLanguage(stored)) {
      savedLang = stored;
    }
  } catch {
    // ignore storage failures
  }

  const parsed = parseRoute(window.location.pathname, savedLang);
  return parsed;
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(resolveInitialRoute);
  const [orderForm, setOrderForm] = useState<OrderFormData>(() => createInitialOrderForm());
  const [orderStep, setOrderStep] = useState<number>(1);
  const [orderSessionKey, setOrderSessionKey] = useState<number>(0);

  const lang = route.lang;
  const copy = UI_COPY[lang];

  // Sync <html lang>, dir, SEO title/description, and canonical path
  useEffect(() => {
    const dir = getDirection(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = copy.metaTitle;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', copy.metaDescription);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', copy.metaTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', copy.metaDescription);

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }

    const expectedPath = buildPath(lang, route.page, route.slug);
    if (window.location.pathname === '/' || window.location.pathname !== expectedPath) {
      window.history.replaceState(null, '', expectedPath);
    }
  }, [lang, route.page, route.slug, copy.metaTitle, copy.metaDescription]);

  // Listen for browser back/forward
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname, lang));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [lang]);

  const navigate = useCallback(
    (page: PageKind, slug?: string) => {
      const nextPath = buildPath(lang, page, slug);
      window.history.pushState(null, '', nextPath);
      setRoute({ lang, page, slug });
      if (page === 'order' && !orderForm.serviceId) {
        setOrderStep(1);
        setOrderSessionKey((k) => k + 1);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [lang, orderForm.serviceId]
  );

  const switchLanguage = useCallback((targetLang: Language) => {
    const nextPath = switchLanguageInPath(window.location.pathname, targetLang);
    window.history.pushState(null, '', nextPath);
    setRoute((prev) => ({ ...prev, lang: targetLang }));
  }, []);

  const handleOrderService = useCallback(
    (serviceId: ServiceId) => {
      setOrderForm((prev) => ({ ...prev, serviceId }));
      setOrderStep(2);
      setOrderSessionKey((k) => k + 1);
      const nextPath = buildPath(lang, 'order');
      window.history.pushState(null, '', nextPath);
      setRoute({ lang, page: 'order' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [lang]
  );

  return (
    <div className="relative min-h-screen flex flex-col">
      <SilkBackdrop />
      <Header
        lang={lang}
        currentPage={route.page}
        onNavigate={navigate}
        onSwitchLanguage={switchLanguage}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage lang={lang} onNavigate={navigate} onOrderService={handleOrderService} />
        )}
        {(route.page === 'services' || route.page === 'service-detail') && (
          <ServicesView
            lang={lang}
            slug={route.slug}
            onNavigate={navigate}
            onOrderService={handleOrderService}
          />
        )}
        {(route.page === 'portfolio' || route.page === 'project-detail') && (
          <PortfolioView
            lang={lang}
            slug={route.slug}
            onNavigate={navigate}
            onOrderService={handleOrderService}
          />
        )}
        {route.page === 'contact' && <ContactView lang={lang} onNavigate={navigate} />}
        {route.page === 'order' && (
          <OrderFormView
            key={orderSessionKey}
            lang={lang}
            formData={orderForm}
            initialStep={orderStep}
            onChange={setOrderForm}
          />
        )}
      </main>

      <Footer lang={lang} onNavigate={navigate} />
    </div>
  );
}
