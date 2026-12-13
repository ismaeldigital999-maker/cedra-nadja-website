import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import type { Language, PageKind, ServiceId } from '../types/studio';
import { getServiceBySlug, SERVICES, UI_COPY } from '../config/studioConfig';
import { buildServiceInquiryUrl } from '../utils/whatsapp';
import { MediaFrame } from './MediaFrame';
import { OrnamentalPillButton, OrnamentalPillLink } from './OrnamentalButtons';

interface ServicesViewProps {
  lang: Language;
  slug?: string;
  onNavigate: (page: PageKind, slug?: string) => void;
  onOrderService: (serviceId: ServiceId) => void;
}

export function ServicesView({ lang, slug, onNavigate, onOrderService }: ServicesViewProps) {
  const copy = UI_COPY[lang];
  const isRtl = lang === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const selectedService = slug ? getServiceBySlug(slug) : undefined;

  if (selectedService) {
    const whatsappHref = buildServiceInquiryUrl(copy.whatsapp, selectedService.title[lang]);

    return (
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8">
          <OrnamentalPillButton
            variant="secondary"
            showFlourish={false}
            onClick={() => onNavigate('services')}
          >
            <BackArrow className="h-4 w-4 text-[#D6C5B1]" />
            <span>{copy.servicePage.backToServices}</span>
          </OrnamentalPillButton>
        </div>

        <div className="silk-card grid gap-8 rounded-[34px] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <MediaFrame
              src={selectedService.image}
              alt={selectedService.imageAlt[lang]}
              fallbackTitle={selectedService.title[lang]}
              aspectClass="aspect-[4/3]"
              priority
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h1 className="font-script text-4xl sm:text-5xl lg:text-6xl text-[#F7F2EA]">
                {selectedService.title[lang]}
              </h1>
              <p className="text-base leading-relaxed text-[#F5E9E8]/90">
                {selectedService.description[lang]}
              </p>

              <div className="pt-4">
                <h2 className="mb-3 text-sm font-semibold tracking-wider text-[#D6C5B1]">
                  {copy.servicePage.includedTitle}
                </h2>
                <ul className="space-y-2.5">
                  {selectedService.included[lang].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#F7F2EA]/85"
                    >
                      <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#D6C5B1]/60 text-[#D6C5B1]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4">
              <OrnamentalPillButton
                variant="primary"
                onClick={() => onOrderService(selectedService.id)}
              >
                {copy.servicePage.orderThisService}
              </OrnamentalPillButton>

              <OrnamentalPillLink
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                <MessageCircle className="h-4 w-4 text-[#D6C5B1]" />
                <span>{copy.servicePage.askOnWhatsApp}</span>
              </OrnamentalPillLink>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-12 max-w-2xl space-y-3">
        <h1 className="font-script text-5xl sm:text-6xl text-[#F7F2EA]">
          {copy.home.servicesTitle}
        </h1>
        <p className="text-base text-[#D8BFC3]">{copy.home.servicesSubtitle}</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {SERVICES.map((service) => {
          const whatsappHref = buildServiceInquiryUrl(copy.whatsapp, service.title[lang]);
          return (
            <article
              key={service.id}
              className="silk-card group flex flex-col justify-between rounded-[30px] p-5 sm:p-7"
            >
              <div>
                <MediaFrame
                  src={service.image}
                  alt={service.imageAlt[lang]}
                  fallbackTitle={service.title[lang]}
                  aspectClass="aspect-[4/3]"
                />
                <div className="mt-6 space-y-3">
                  <h2 className="font-script text-3xl sm:text-4xl text-[#F7F2EA]">
                    {service.title[lang]}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#F5E9E8]/85">
                    {service.description[lang]}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <OrnamentalPillButton
                  variant="primary"
                  onClick={() => onOrderService(service.id)}
                >
                  {copy.home.orderBtn}
                </OrnamentalPillButton>

                <OrnamentalPillButton
                  variant="secondary"
                  onClick={() => onNavigate('service-detail', service.slug)}
                >
                  {copy.home.learnMoreBtn}
                </OrnamentalPillButton>

                <OrnamentalPillLink
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  showFlourish={false}
                >
                  <MessageCircle className="h-4 w-4 text-[#D6C5B1]" />
                  <span>{copy.hero.whatsappCta}</span>
                </OrnamentalPillLink>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
