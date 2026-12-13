import { MessageCircle } from 'lucide-react';
import type { Language, PageKind } from '../types/studio';
import { SERVICES, STUDIO_CONFIG, UI_COPY } from '../config/studioConfig';
import { buildServiceInquiryUrl } from '../utils/whatsapp';
import { StudioLogo } from './StudioLogo';
import { OrnamentalCircleLink, OrnamentalPillLink } from './OrnamentalButtons';

interface FooterProps {
  lang: Language;
  onNavigate: (page: PageKind, slug?: string) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const copy = UI_COPY[lang];
  const whatsappHref = buildServiceInquiryUrl(copy.whatsapp);

  return (
    <footer className="border-t border-[#D6C5B1]/20 bg-[#2F070E]/75 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <a
              href={`/${lang}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block"
            >
              <StudioLogo size="lg" />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-[#D8BFC3]">
              {copy.footer.description}
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-[#D6C5B1]">
              {copy.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F2EA]/85">
              <li>
                <a
                  href={`/${lang}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="hover:text-[#D6C5B1] transition-colors"
                >
                  {copy.nav.home}
                </a>
              </li>
              <li>
                <a
                  href={`/${lang}/services`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="hover:text-[#D6C5B1] transition-colors"
                >
                  {copy.nav.services}
                </a>
              </li>
              <li>
                <a
                  href={`/${lang}/portfolio`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('portfolio');
                  }}
                  className="hover:text-[#D6C5B1] transition-colors"
                >
                  {copy.nav.portfolio}
                </a>
              </li>
              <li>
                <a
                  href={`/${lang}/order`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('order');
                  }}
                  className="hover:text-[#D6C5B1] transition-colors"
                >
                  {copy.nav.startProject}
                </a>
              </li>
              <li>
                <a
                  href={`/${lang}/contact`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="hover:text-[#D6C5B1] transition-colors"
                >
                  {copy.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-[#D6C5B1]">
              {copy.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F2EA]/85">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`/${lang}/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('service-detail', service.slug);
                    }}
                    className="hover:text-[#D6C5B1] transition-colors"
                  >
                    {service.title[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct WhatsApp */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-[#D6C5B1]">
              {copy.footer.directChatTitle}
            </h3>
            <p className="text-sm text-[#F7F2EA]/85" dir="ltr">
              {STUDIO_CONFIG.whatsappDisplay}
            </p>
            <div className="flex items-center gap-3">
              <OrnamentalPillLink
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                <MessageCircle className="h-4 w-4 text-[#D6C5B1]" />
                <span>{copy.hero.whatsappCta}</span>
              </OrnamentalPillLink>
              <OrnamentalCircleLink
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.nav.whatsappAria}
              >
                <MessageCircle className="h-4 w-4 text-[#D6C5B1]" />
              </OrnamentalCircleLink>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#D6C5B1]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8BFC3]">
          <p>{copy.footer.copyright}</p>
          <p>{copy.studioLocation}</p>
        </div>
      </div>
    </footer>
  );
}
