import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowLeft, MessageCircle } from 'lucide-react';
import type { Language, PageKind, ServiceId } from '../types/studio';
import { PORTFOLIO_PROJECTS, SERVICES, STUDIO_CONFIG, UI_COPY } from '../config/studioConfig';
import { buildServiceInquiryUrl } from '../utils/whatsapp';
import { MediaFrame } from './MediaFrame';
import {
  OrnamentalCircleButton,
  OrnamentalCircleLink,
  OrnamentalPillButton,
  OrnamentalPillLink,
} from './OrnamentalButtons';

function ScrollSlideItem({
  children,
  fromLeft,
  testId,
}: {
  children: ReactNode;
  fromLeft: boolean;
  testId?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const hiddenTransform = fromLeft ? '-translate-x-10' : 'translate-x-10';

  return (
    <article
      ref={ref}
      data-testid={testId}
      className={`silk-card group grid items-center gap-6 rounded-[30px] p-5 sm:p-7 lg:grid-cols-12 lg:gap-10 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? 'opacity-100 translate-x-0' : `opacity-0 ${hiddenTransform}`
      }`}
    >
      {children}
    </article>
  );
}

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageKind, slug?: string) => void;
  onOrderService: (serviceId: ServiceId) => void;
}

export function HomePage({ lang, onNavigate, onOrderService }: HomePageProps) {
  const [portfolioFilter, setPortfolioFilter] = useState<'all' | ServiceId>('all');
  const copy = UI_COPY[lang];
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const filterCategories: { id: 'all' | ServiceId; label: string }[] = [
    { id: 'all', label: copy.home.allFilter },
    ...SERVICES.slice(0, 4).map((s) => ({ id: s.id, label: s.title[lang] })),
  ];

  const visibleProjects =
    portfolioFilter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.serviceId === portfolioFilter);

  const generalWhatsAppUrl = buildServiceInquiryUrl(copy.whatsapp);

  return (
    <div className="overflow-x-hidden">
      {/* 1. Short Editorial Hero */}
      <section className="relative mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-widest text-[#D6C5B1]">
              {copy.hero.kicker}
            </p>
            <h1 className="font-script text-5xl sm:text-6xl lg:text-[4.25rem] text-[#F7F2EA] drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
              {copy.hero.headline}
            </h1>
            <p className="max-w-lg text-base sm:text-lg leading-relaxed text-[#F5E9E8]/90">
              {copy.hero.subline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <OrnamentalPillButton
                variant="primary"
                onClick={() => onNavigate('order')}
                data-testid="hero-start-project"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowIcon className="h-4 w-4 text-[#D6C5B1]" />
              </OrnamentalPillButton>

              <OrnamentalPillButton
                variant="secondary"
                onClick={() => onNavigate('portfolio')}
              >
                {copy.hero.secondaryCta}
              </OrnamentalPillButton>

              <OrnamentalCircleLink
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.nav.whatsappAria}
              >
                <MessageCircle className="h-4 w-4 text-[#D6C5B1]" />
              </OrnamentalCircleLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="group relative">
              <MediaFrame
                src={STUDIO_CONFIG.heroImage}
                alt="CEDRA NADJA digital creative studio silk aesthetic showcase"
                fallbackTitle="Cedra Nadja"
                aspectClass="aspect-[16/10]"
                priority
              />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex justify-center">
          <OrnamentalCircleButton
            aria-label={copy.hero.scrollLabel}
            onClick={() => {
              document.getElementById('home-services')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <ArrowDown className="h-4 w-4 text-[#D6C5B1]" />
          </OrnamentalCircleButton>
        </div>
      </section>

      {/* 2. Services: Alternating Left & Right Scroll Reveal */}
      <section
        id="home-services"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20 overflow-x-hidden"
      >
        <div className="mb-12 max-w-2xl space-y-3">
          <h2 className="font-script text-4xl sm:text-5xl text-[#F7F2EA]">
            {copy.home.servicesTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#D8BFC3]">{copy.home.servicesSubtitle}</p>
        </div>

        <div className="space-y-10 sm:space-y-14">
          {SERVICES.map((service, index) => {
            const fromLeft = index % 2 === 0;

            return (
              <ScrollSlideItem
                key={service.id}
                fromLeft={fromLeft}
                testId={`service-card-${service.id}`}
              >
                <div
                  className={`lg:col-span-6 ${
                    index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <MediaFrame
                    src={service.image}
                    alt={service.imageAlt[lang]}
                    fallbackTitle={service.title[lang]}
                    aspectClass="aspect-[4/3]"
                  />
                </div>

                <div
                  className={`lg:col-span-6 space-y-5 ${
                    index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="text-xs font-medium tracking-widest text-[#D6C5B1] tabular-nums">
                    0{index + 1}
                  </div>
                  <h3 className="font-script text-4xl sm:text-5xl text-[#F7F2EA]">
                    {service.title[lang]}
                  </h3>
                  <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#F5E9E8]/85">
                    {service.shortLine[lang]}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <OrnamentalPillButton
                      variant="primary"
                      onClick={() => onOrderService(service.id)}
                      data-testid={`order-service-${service.id}`}
                    >
                      {copy.home.orderBtn}
                    </OrnamentalPillButton>

                    <OrnamentalPillButton
                      variant="secondary"
                      onClick={() => onNavigate('service-detail', service.slug)}
                    >
                      {copy.home.learnMoreBtn}
                    </OrnamentalPillButton>
                  </div>
                </div>
              </ScrollSlideItem>
            );
          })}
        </div>
      </section>

      {/* 3. Small Portfolio Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <h2 className="font-script text-4xl sm:text-5xl text-[#F7F2EA]">
              {copy.home.portfolioTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#D8BFC3]">{copy.home.portfolioSubtitle}</p>
          </div>

          <div
            role="group"
            aria-label={copy.home.portfolioTitle}
            className="flex flex-wrap items-center gap-2.5"
          >
            {filterCategories.map((cat) => (
              <OrnamentalPillButton
                key={cat.id}
                variant="choice"
                selected={portfolioFilter === cat.id}
                showFlourish={false}
                onClick={() => setPortfolioFilter(cat.id)}
                className="!px-4 !text-xs sm:!text-sm"
              >
                {cat.label}
              </OrnamentalPillButton>
            ))}
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const parentService = SERVICES.find((s) => s.id === project.serviceId);
            return (
              <article
                key={project.id}
                className="silk-card group flex flex-col justify-between rounded-[30px] p-5 sm:p-6"
              >
                <div>
                  <MediaFrame
                    src={project.image}
                    alt={project.imageAlt[lang]}
                    fallbackTitle={project.title[lang]}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="mt-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-[#D6C5B1]">
                      <span>{copy.home.conceptLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{parentService?.title[lang]}</span>
                    </div>
                    <h3 className="font-script text-3xl sm:text-4xl text-[#F7F2EA]">
                      {project.title[lang]}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#F5E9E8]/85">
                      {project.shortDesc[lang]}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <OrnamentalPillButton
                    variant="secondary"
                    onClick={() => onNavigate('project-detail', project.slug)}
                  >
                    {copy.home.viewProjectBtn}
                  </OrnamentalPillButton>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Final Contact Buttons */}
      <section className="mx-auto max-w-5xl px-4 pt-6 pb-20 sm:px-6 lg:px-8">
        <div className="silk-card rounded-[34px] px-6 py-12 text-center sm:px-12 sm:py-16">
          <h2 className="font-script text-4xl sm:text-5xl lg:text-6xl text-[#F7F2EA]">
            {copy.home.contactTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#D8BFC3]">
            {copy.home.contactSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <OrnamentalPillButton
              variant="primary"
              onClick={() => onNavigate('order')}
            >
              {copy.home.startProjectBtn}
            </OrnamentalPillButton>
            <OrnamentalPillLink
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <MessageCircle className="h-4 w-4 text-[#D6C5B1]" />
              <span>{copy.home.chatWhatsAppBtn}</span>
            </OrnamentalPillLink>
          </div>
        </div>
      </section>
    </div>
  );
}
