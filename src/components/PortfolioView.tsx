import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import type { Language, PageKind, ServiceId } from '../types/studio';
import { getProjectBySlug, PORTFOLIO_PROJECTS, SERVICES, UI_COPY } from '../config/studioConfig';
import { buildProjectInquiryUrl } from '../utils/whatsapp';
import { MediaFrame } from './MediaFrame';
import { OrnamentalPillButton, OrnamentalPillLink } from './OrnamentalButtons';

interface PortfolioViewProps {
  lang: Language;
  slug?: string;
  onNavigate: (page: PageKind, slug?: string) => void;
  onOrderService: (serviceId: ServiceId) => void;
}

export function PortfolioView({ lang, slug, onNavigate, onOrderService }: PortfolioViewProps) {
  const [filter, setFilter] = useState<'all' | ServiceId>('all');
  const copy = UI_COPY[lang];
  const isRtl = lang === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (project) {
    const parentService = SERVICES.find((s) => s.id === project.serviceId);
    const whatsappHref = buildProjectInquiryUrl(copy.whatsapp, project.title[lang]);

    return (
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8">
          <OrnamentalPillButton
            variant="secondary"
            showFlourish={false}
            onClick={() => onNavigate('portfolio')}
          >
            <BackArrow className="h-4 w-4 text-[#D6C5B1]" />
            <span>{copy.portfolioPage.backToPortfolio}</span>
          </OrnamentalPillButton>
        </div>

        <article className="silk-card rounded-[34px] p-6 sm:p-10 space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#D6C5B1]">
              <span>{copy.home.conceptLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{parentService?.title[lang]}</span>
            </div>
            <h1 className="font-script text-4xl sm:text-5xl lg:text-6xl text-[#F7F2EA]">
              {project.title[lang]}
            </h1>
          </div>

          <MediaFrame
            src={project.image}
            alt={project.imageAlt[lang]}
            fallbackTitle={project.title[lang]}
            aspectClass="aspect-[16/10]"
            priority
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="mb-2 text-sm font-semibold tracking-wider text-[#D6C5B1]">
                  {copy.portfolioPage.overviewTitle}
                </h2>
                <p className="text-base leading-relaxed text-[#F5E9E8]/90">
                  {project.overview[lang]}
                </p>
              </div>
              <div>
                <h2 className="mb-2 text-sm font-semibold tracking-wider text-[#D6C5B1]">
                  {copy.portfolioPage.creativeDirectionTitle}
                </h2>
                <p className="text-base leading-relaxed text-[#F5E9E8]/90">
                  {project.creativeDirection[lang]}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="mb-3 text-sm font-semibold tracking-wider text-[#D6C5B1]">
                  {copy.portfolioPage.highlightsTitle}
                </h2>
                <ul className="space-y-2.5">
                  {project.highlights[lang].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F7F2EA]/85">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#D6C5B1]/60 text-[#D6C5B1]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="mb-3 text-sm font-semibold tracking-wider text-[#D6C5B1]">
                  {copy.portfolioPage.paletteTitle}
                </h2>
                <div className="flex items-center gap-3">
                  {project.paletteUsed.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      className="h-9 w-9 rounded-full border border-[#D6C5B1]/75 shadow-inner"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#D6C5B1]/20 pt-6">
            <OrnamentalPillButton
              variant="primary"
              onClick={() => onOrderService(project.serviceId)}
            >
              {copy.portfolioPage.startSimilar}
            </OrnamentalPillButton>
            <OrnamentalPillLink
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <MessageCircle className="h-4 w-4 text-[#D6C5B1]" />
              <span>{copy.portfolioPage.discussWhatsApp}</span>
            </OrnamentalPillLink>
          </div>
        </article>
      </section>
    );
  }

  const filterCategories: { id: 'all' | ServiceId; label: string }[] = [
    { id: 'all', label: copy.home.allFilter },
    ...SERVICES.slice(0, 4).map((s) => ({ id: s.id, label: s.title[lang] })),
  ];

  const filtered =
    filter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.serviceId === filter);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <h1 className="font-script text-5xl sm:text-6xl text-[#F7F2EA]">
            {copy.portfolioPage.title}
          </h1>
          <p className="text-base text-[#D8BFC3]">{copy.portfolioPage.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {filterCategories.map((cat) => (
            <OrnamentalPillButton
              key={cat.id}
              variant="choice"
              selected={filter === cat.id}
              showFlourish={false}
              onClick={() => setFilter(cat.id)}
              className="!px-4 !text-xs sm:!text-sm"
            >
              {cat.label}
            </OrnamentalPillButton>
          ))}
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {filtered.map((item) => {
          const parentService = SERVICES.find((s) => s.id === item.serviceId);
          return (
            <article
              key={item.id}
              className="silk-card group flex flex-col justify-between rounded-[30px] p-5 sm:p-6"
            >
              <div>
                <MediaFrame
                  src={item.image}
                  alt={item.imageAlt[lang]}
                  fallbackTitle={item.title[lang]}
                  aspectClass="aspect-[4/3]"
                />
                <div className="mt-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-[#D6C5B1]">
                    <span>{copy.home.conceptLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{parentService?.title[lang]}</span>
                  </div>
                  <h2 className="font-script text-3xl sm:text-4xl text-[#F7F2EA]">
                    {item.title[lang]}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#F5E9E8]/85">
                    {item.shortDesc[lang]}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <OrnamentalPillButton
                  variant="secondary"
                  onClick={() => onNavigate('project-detail', item.slug)}
                >
                  {copy.home.viewProjectBtn}
                </OrnamentalPillButton>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
