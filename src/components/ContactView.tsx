import { Globe, MessageCircle } from 'lucide-react';
import type { Language, PageKind } from '../types/studio';
import { STUDIO_CONFIG, UI_COPY } from '../config/studioConfig';
import { buildServiceInquiryUrl } from '../utils/whatsapp';
import { OrnamentalPillButton, OrnamentalPillLink } from './OrnamentalButtons';

interface ContactViewProps {
  lang: Language;
  onNavigate: (page: PageKind) => void;
}

export function ContactView({ lang, onNavigate }: ContactViewProps) {
  const copy = UI_COPY[lang];
  const whatsappHref = buildServiceInquiryUrl(copy.whatsapp);

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-12 max-w-2xl space-y-3">
        <h1 className="font-script text-5xl sm:text-6xl text-[#F7F2EA]">
          {copy.contactPage.title}
        </h1>
        <p className="text-base text-[#D8BFC3]">{copy.contactPage.subtitle}</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Direct WhatsApp Card */}
        <div className="silk-card flex flex-col justify-between rounded-[32px] p-7 sm:p-9 space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#D6C5B1]">
              <Globe className="h-4 w-4" />
              <span>{copy.contactPage.availabilityLabel}</span>
            </div>
            <p className="text-sm text-[#F5E9E8]/90">{copy.contactPage.availabilityValue}</p>

            <h2 className="font-script text-3xl sm:text-4xl text-[#F7F2EA] pt-2">
              {copy.contactPage.whatsappTitle}
            </h2>
            <p className="text-base font-medium text-[#D6C5B1]" dir="ltr">
              {STUDIO_CONFIG.whatsappDisplay}
            </p>
            <p className="text-xs leading-relaxed text-[#D8BFC3]">
              {copy.contactPage.whatsappNote}
            </p>
          </div>

          <div className="pt-2">
            <OrnamentalPillLink
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              <MessageCircle className="h-4 w-4 text-[#D6C5B1]" />
              <span>{copy.contactPage.openWhatsAppBtn}</span>
            </OrnamentalPillLink>
          </div>
        </div>

        {/* Structured Brief Card */}
        <div className="silk-card flex flex-col justify-between rounded-[32px] p-7 sm:p-9 space-y-6">
          <div className="space-y-4">
            <h2 className="font-script text-3xl sm:text-4xl text-[#F7F2EA]">
              {copy.contactPage.orFormTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#F5E9E8]/85">
              {copy.contactPage.orFormNote}
            </p>
          </div>

          <div className="pt-2">
            <OrnamentalPillButton variant="secondary" onClick={() => onNavigate('order')}>
              {copy.contactPage.startFormBtn}
            </OrnamentalPillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
