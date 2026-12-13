import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import type { CurrencyCode, Language, OrderFormData, ServiceId, ValidationErrors } from '../types/studio';
import {
  COLOR_SWATCHES,
  DESIGN_STYLE_OPTIONS,
  getServiceById,
  SERVICES,
  UI_COPY,
} from '../config/studioConfig';
import { MAX_LONG_TEXT_LENGTH, validateAllOrderSteps, validateOrderStep } from '../utils/formValidation';
import { buildDirectWhatsAppUrl, buildOrderWhatsAppMessage } from '../utils/whatsapp';
import { OrnamentalCircleButton, OrnamentalPillButton, OrnamentalPillLink } from './OrnamentalButtons';

interface OrderFormViewProps {
  lang: Language;
  formData: OrderFormData;
  initialStep?: number;
  onChange: (updater: (prev: OrderFormData) => OrderFormData) => void;
}

const CURRENCIES: CurrencyCode[] = ['DZD', 'EUR', 'USD'];

export function OrderFormView({
  lang,
  formData,
  initialStep = 1,
  onChange,
}: OrderFormViewProps) {
  const [step, setStep] = useState<number>(initialStep);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const copy = UI_COPY[lang];
  const f = copy.orderForm;
  const isRtl = lang === 'ar';
  const NextArrow = isRtl ? ArrowLeft : ArrowRight;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const setField = <K extends keyof OrderFormData>(key: K, value: OrderFormData[K]) => {
    onChange((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const toggleMulti = (key: 'selectedColors' | 'selectedStyles', id: string) => {
    onChange((prev) => {
      const exists = prev[key].includes(id);
      return {
        ...prev,
        [key]: exists ? prev[key].filter((item) => item !== id) : [...prev[key], id],
      };
    });
  };

  const handleNext = () => {
    const stepErrors = validateOrderStep(step, formData, copy.validation);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setStep((s) => Math.min(5, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectService = (serviceId: ServiceId) => {
    setField('serviceId', serviceId);
  };

  const selectedService = getServiceById(formData.serviceId);

  const colorLabelsMap = useMemo(
    () => Object.fromEntries(COLOR_SWATCHES.map((c) => [c.id, c.label[lang]])),
    [lang]
  );
  const styleLabelsMap = useMemo(
    () => Object.fromEntries(DESIGN_STYLE_OPTIONS.map((s) => [s.id, s.label[lang]])),
    [lang]
  );

  const allErrors = validateAllOrderSteps(formData, copy.validation);
  const isReadyToSend = Object.keys(allErrors).length === 0;

  const whatsappMessage = useMemo(
    () =>
      buildOrderWhatsAppMessage(formData, {
        lang,
        labels: copy.whatsapp,
        serviceTitle: selectedService?.title[lang] ?? '',
        colorLabelsMap,
        styleLabelsMap,
      }),
    [formData, lang, copy.whatsapp, selectedService, colorLabelsMap, styleLabelsMap]
  );

  const whatsappSendUrl = buildDirectWhatsAppUrl(whatsappMessage);

  const progressPercent = (step / 5) * 100;

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8 space-y-3 text-center">
        <h1 className="font-script text-5xl sm:text-6xl text-[#F7F2EA]">{f.title}</h1>
        <p className="text-sm sm:text-base text-[#D8BFC3]">{f.subtitle}</p>
      </div>

      {/* Progress Bar & Step Indicators */}
      <div className="mb-8 space-y-3">
        <div className="flex items-center justify-between text-xs font-medium text-[#D6C5B1] tabular-nums">
          <span>
            {f.stepOf} {step} / 5 — {f.steps[step - 1]}
          </span>
          <span>{Math.round(progressPercent)}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#2E060C] border border-[#D6C5B1]/25">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#D6C5B1] to-[#F5E9E8] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="hidden sm:flex items-center justify-between gap-2 pt-1">
          {f.steps.map((label, idx) => {
            const stepNum = idx + 1;
            const isCurrent = step === stepNum;
            const isCompleted = step > stepNum;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  if (stepNum < step) {
                    setErrors({});
                    setStep(stepNum);
                  }
                }}
                disabled={stepNum > step}
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs transition-colors ${
                  isCurrent
                    ? 'border border-[#D6C5B1] bg-[#611421] text-[#F7F2EA]'
                    : isCompleted
                    ? 'border border-[#D6C5B1]/45 text-[#D6C5B1] hover:border-[#D6C5B1] cursor-pointer'
                    : 'text-[#D8BFC3]/50 cursor-default'
                }`}
              >
                <span className="tabular-nums">0{stepNum}</span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Form Card */}
      <div className="silk-card rounded-[34px] p-6 sm:p-10">
        {/* STEP 1: SERVICE CHOICE */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="font-script text-3xl sm:text-4xl text-[#F7F2EA]">
              {f.chooseServicePrompt}
            </h2>
            <div className="flex flex-wrap gap-3.5">
              {SERVICES.map((service) => {
                const isSelected = formData.serviceId === service.id;
                return (
                  <OrnamentalPillButton
                    key={service.id}
                    variant="choice"
                    selected={isSelected}
                    onClick={() => handleSelectService(service.id)}
                    data-testid={`step1-service-${service.id}`}
                    aria-pressed={isSelected}
                    className="!px-6"
                  >
                    {isSelected && <Check className="h-4 w-4 text-[#D6C5B1]" />}
                    <span>{service.title[lang]}</span>
                  </OrnamentalPillButton>
                );
              })}
            </div>
            {selectedService && (
              <p className="text-sm text-[#F5E9E8]/85 leading-relaxed pt-1">
                {selectedService.shortLine[lang]}
              </p>
            )}
            {errors.serviceId && (
              <p role="alert" className="text-sm text-[#F5E9E8] underline decoration-[#D6C5B1]">
                {errors.serviceId}
              </p>
            )}
          </div>
        )}

        {/* STEP 2: SERVICE-SPECIFIC DETAILS */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <p className="text-xs tracking-wider text-[#D6C5B1]">
                {selectedService?.title[lang]}
              </p>
              <h2 className="font-script text-3xl sm:text-4xl text-[#F7F2EA]">
                {f.detailsTitle}
              </h2>
            </div>

            {formData.serviceId === 'store' && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="storeName" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.storeNameLabel}
                  </label>
                  <input
                    id="storeName"
                    type="text"
                    className="cn-input"
                    value={formData.storeName}
                    onChange={(e) => setField('storeName', e.target.value)}
                    placeholder={f.storeNamePlaceholder}
                  />
                  {errors.storeName && (
                    <p role="alert" className="mt-1.5 text-xs text-[#F5E9E8] underline decoration-[#D6C5B1]">
                      {errors.storeName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="storeProducts" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.storeProductsLabel}
                  </label>
                  <input
                    id="storeProducts"
                    type="text"
                    className="cn-input"
                    value={formData.storeProducts}
                    onChange={(e) => setField('storeProducts', e.target.value)}
                    placeholder={f.storeProductsPlaceholder}
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-sm text-[#F7F2EA]">
                    <label htmlFor="storeFeatures">{f.storeFeaturesLabel}</label>
                    <span className="text-xs text-[#D6C5B1] tabular-nums">
                      {formData.storeFeatures.length} {f.charCountSuffix}
                    </span>
                  </div>
                  <textarea
                    id="storeFeatures"
                    rows={4}
                    maxLength={MAX_LONG_TEXT_LENGTH}
                    className="cn-input !py-3"
                    value={formData.storeFeatures}
                    onChange={(e) => setField('storeFeatures', e.target.value)}
                    placeholder={f.storeFeaturesPlaceholder}
                  />
                </div>
              </div>
            )}

            {formData.serviceId === 'presentation' && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="presentationTopic" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.presentationTopicLabel}
                  </label>
                  <input
                    id="presentationTopic"
                    type="text"
                    className="cn-input"
                    value={formData.presentationTopic}
                    onChange={(e) => setField('presentationTopic', e.target.value)}
                    placeholder={f.presentationTopicPlaceholder}
                  />
                  {errors.presentationTopic && (
                    <p role="alert" className="mt-1.5 text-xs text-[#F5E9E8] underline decoration-[#D6C5B1]">
                      {errors.presentationTopic}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="presentationSubject" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.presentationSubjectLabel}
                  </label>
                  <input
                    id="presentationSubject"
                    type="text"
                    className="cn-input"
                    value={formData.presentationSubject}
                    onChange={(e) => setField('presentationSubject', e.target.value)}
                    placeholder={f.presentationSubjectPlaceholder}
                  />
                </div>

                <div>
                  <label htmlFor="presentationLevel" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.presentationLevelLabel}
                  </label>
                  <input
                    id="presentationLevel"
                    type="text"
                    className="cn-input"
                    value={formData.presentationLevel}
                    onChange={(e) => setField('presentationLevel', e.target.value)}
                    placeholder={f.presentationLevelPlaceholder}
                  />
                </div>

                <div>
                  <label htmlFor="presentationSlides" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.presentationSlidesLabel}
                  </label>
                  <input
                    id="presentationSlides"
                    type="text"
                    className="cn-input"
                    value={formData.presentationSlides}
                    onChange={(e) => setField('presentationSlides', e.target.value)}
                    placeholder={f.presentationSlidesPlaceholder}
                  />
                </div>

                <div>
                  <label htmlFor="presentationLanguage" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.presentationLanguageLabel}
                  </label>
                  <input
                    id="presentationLanguage"
                    type="text"
                    className="cn-input"
                    value={formData.presentationLanguage}
                    onChange={(e) => setField('presentationLanguage', e.target.value)}
                    placeholder={f.presentationLanguagePlaceholder}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="presentationDeadline" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.presentationDeadlineLabel}
                  </label>
                  <input
                    id="presentationDeadline"
                    type="date"
                    className="cn-input"
                    value={formData.presentationDeadline}
                    onChange={(e) => setField('presentationDeadline', e.target.value)}
                  />
                </div>
              </div>
            )}

            {formData.serviceId === 'wedding' && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="weddingCoupleNames" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.weddingCoupleLabel}
                  </label>
                  <input
                    id="weddingCoupleNames"
                    type="text"
                    className="cn-input"
                    value={formData.weddingCoupleNames}
                    onChange={(e) => setField('weddingCoupleNames', e.target.value)}
                    placeholder={f.weddingCouplePlaceholder}
                  />
                  {errors.weddingCoupleNames && (
                    <p role="alert" className="mt-1.5 text-xs text-[#F5E9E8] underline decoration-[#D6C5B1]">
                      {errors.weddingCoupleNames}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="weddingDate" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.weddingDateLabel}
                  </label>
                  <input
                    id="weddingDate"
                    type="date"
                    className="cn-input"
                    value={formData.weddingDate}
                    onChange={(e) => setField('weddingDate', e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="weddingTime" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.weddingTimeLabel}
                  </label>
                  <input
                    id="weddingTime"
                    type="time"
                    className="cn-input"
                    value={formData.weddingTime}
                    onChange={(e) => setField('weddingTime', e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="weddingVenue" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.weddingVenueLabel}
                  </label>
                  <input
                    id="weddingVenue"
                    type="text"
                    className="cn-input"
                    value={formData.weddingVenue}
                    onChange={(e) => setField('weddingVenue', e.target.value)}
                    placeholder={f.weddingVenuePlaceholder}
                  />
                </div>

                <div>
                  <label htmlFor="weddingLanguage" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.weddingLanguageLabel}
                  </label>
                  <input
                    id="weddingLanguage"
                    type="text"
                    className="cn-input"
                    value={formData.weddingLanguage}
                    onChange={(e) => setField('weddingLanguage', e.target.value)}
                    placeholder={f.weddingLanguagePlaceholder}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="weddingMedia" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.weddingMediaLabel}
                  </label>
                  <input
                    id="weddingMedia"
                    type="text"
                    className="cn-input"
                    value={formData.weddingMedia}
                    onChange={(e) => setField('weddingMedia', e.target.value)}
                    placeholder={f.weddingMediaPlaceholder}
                  />
                </div>
              </div>
            )}

            {formData.serviceId === 'registration' && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="registrationOrg" className="mb-2 block text-sm text-[#F7F2EA]">
                    {f.registrationOrgLabel}
                  </label>
                  <input
                    id="registrationOrg"
                    type="text"
                    className="cn-input"
                    value={formData.registrationOrg}
                    onChange={(e) => setField('registrationOrg', e.target.value)}
                    placeholder={f.registrationOrgPlaceholder}
                  />
                  {errors.registrationOrg && (
                    <p role="alert" className="mt-1.5 text-xs text-[#F5E9E8] underline decoration-[#D6C5B1]">
                      {errors.registrationOrg}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="registrationAudience" className="mb-2 block text-sm text-[#F7F2EA]">
                      {f.registrationAudienceLabel}
                    </label>
                    <input
                      id="registrationAudience"
                      type="text"
                      className="cn-input"
                      value={formData.registrationAudience}
                      onChange={(e) => setField('registrationAudience', e.target.value)}
                      placeholder={f.registrationAudiencePlaceholder}
                    />
                  </div>
                  <div>
                    <label htmlFor="registrationExpectedCount" className="mb-2 block text-sm text-[#F7F2EA]">
                      {f.registrationExpectedLabel}
                    </label>
                    <input
                      id="registrationExpectedCount"
                      type="text"
                      className="cn-input"
                      value={formData.registrationExpectedCount}
                      onChange={(e) => setField('registrationExpectedCount', e.target.value)}
                      placeholder={f.registrationExpectedPlaceholder}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-sm text-[#F7F2EA]">
                    <label htmlFor="registrationFields">{f.registrationFieldsLabel}</label>
                    <span className="text-xs text-[#D6C5B1] tabular-nums">
                      {formData.registrationFields.length} {f.charCountSuffix}
                    </span>
                  </div>
                  <textarea
                    id="registrationFields"
                    rows={4}
                    maxLength={MAX_LONG_TEXT_LENGTH}
                    className="cn-input !py-3"
                    value={formData.registrationFields}
                    onChange={(e) => setField('registrationFields', e.target.value)}
                    placeholder={f.registrationFieldsPlaceholder}
                  />
                </div>
              </div>
            )}

            {formData.serviceId === 'custom' && (
              <div>
                <div className="mb-2 flex items-center justify-between text-sm text-[#F7F2EA]">
                  <label htmlFor="customDescription">{f.customDescLabel}</label>
                  <span className="text-xs text-[#D6C5B1] tabular-nums">
                    {formData.customDescription.length} {f.charCountSuffix}
                  </span>
                </div>
                <textarea
                  id="customDescription"
                  rows={5}
                  maxLength={MAX_LONG_TEXT_LENGTH}
                  className="cn-input !py-3"
                  value={formData.customDescription}
                  onChange={(e) => setField('customDescription', e.target.value)}
                  placeholder={f.customDescPlaceholder}
                />
                {errors.customDescription && (
                  <p role="alert" className="mt-1.5 text-xs text-[#F5E9E8] underline decoration-[#D6C5B1]">
                    {errors.customDescription}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* STEP 3: PREFERRED COLORS (CIRCLES) + STYLE + BUDGET + NOTES */}
        {step === 3 && (
          <div className="space-y-8">
            {/* Colors */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-script text-3xl sm:text-4xl text-[#F7F2EA]">
                  {f.colorsTitle}
                </h2>
                <span className="text-xs text-[#D6C5B1]">{f.optionalBadge}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#D8BFC3]">{f.colorsHint}</p>

              <div className="flex flex-wrap gap-3">
                {COLOR_SWATCHES.map((swatch) => {
                  const selected = formData.selectedColors.includes(swatch.id);
                  return (
                    <OrnamentalPillButton
                      key={swatch.id}
                      variant="choice"
                      selected={selected}
                      showFlourish={false}
                      aria-pressed={selected}
                      onClick={() => toggleMulti('selectedColors', swatch.id)}
                      className="!px-4"
                    >
                      <span
                        aria-hidden="true"
                        className="h-6 w-6 rounded-full border border-[#D6C5B1]/90 shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)] shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span>{swatch.label[lang]}</span>
                      {selected && <Check className="h-3.5 w-3.5 text-[#D6C5B1]" />}
                    </OrnamentalPillButton>
                  );
                })}
              </div>

              <div className="pt-1">
                <label htmlFor="otherColor" className="mb-2 block text-xs sm:text-sm text-[#F5E9E8]/90">
                  {f.otherColorLabel}
                </label>
                <input
                  id="otherColor"
                  type="text"
                  className="cn-input"
                  value={formData.otherColor}
                  onChange={(e) => setField('otherColor', e.target.value)}
                  placeholder={f.otherColorPlaceholder}
                />
              </div>
            </div>

            {/* Styles */}
            <div className="space-y-4 border-t border-[#D6C5B1]/20 pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-script text-3xl sm:text-4xl text-[#F7F2EA]">
                  {f.styleTitle}
                </h2>
                <span className="text-xs text-[#D6C5B1]">{f.optionalBadge}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#D8BFC3]">{f.styleHint}</p>

              <div className="flex flex-wrap gap-3">
                {DESIGN_STYLE_OPTIONS.map((styleOpt) => {
                  const selected = formData.selectedStyles.includes(styleOpt.id);
                  return (
                    <OrnamentalPillButton
                      key={styleOpt.id}
                      variant="choice"
                      selected={selected}
                      showFlourish={false}
                      aria-pressed={selected}
                      onClick={() => toggleMulti('selectedStyles', styleOpt.id)}
                      className="!px-5"
                    >
                      {selected && <Check className="h-3.5 w-3.5 text-[#D6C5B1]" />}
                      <span>{styleOpt.label[lang]}</span>
                    </OrnamentalPillButton>
                  );
                })}
              </div>

              <div className="pt-1">
                <label htmlFor="otherStyle" className="mb-2 block text-xs sm:text-sm text-[#F5E9E8]/90">
                  {f.otherStyleLabel}
                </label>
                <input
                  id="otherStyle"
                  type="text"
                  className="cn-input"
                  value={formData.otherStyle}
                  onChange={(e) => setField('otherStyle', e.target.value)}
                  placeholder={f.otherStylePlaceholder}
                />
              </div>
            </div>

            {/* Budget, Currency & Delivery */}
            <div className="grid gap-5 border-t border-[#D6C5B1]/20 pt-6 sm:grid-cols-3">
              <div>
                <label htmlFor="budget" className="mb-2 block text-sm text-[#F7F2EA]">
                  {f.budgetLabel}
                </label>
                <input
                  id="budget"
                  type="text"
                  inputMode="numeric"
                  className="cn-input tabular-nums"
                  value={formData.budget}
                  onChange={(e) => setField('budget', e.target.value)}
                  placeholder={f.budgetPlaceholder}
                />
              </div>

              <div>
                <span className="mb-2 block text-sm text-[#F7F2EA]">{f.currencyLabel}</span>
                <div className="flex items-center gap-2">
                  {CURRENCIES.map((cur) => (
                    <OrnamentalCircleButton
                      key={cur}
                      active={formData.currency === cur}
                      onClick={() => setField('currency', cur)}
                      aria-pressed={formData.currency === cur}
                    >
                      {cur}
                    </OrnamentalCircleButton>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="deliveryDate" className="mb-2 block text-sm text-[#F7F2EA]">
                  {f.deliveryDateLabel}
                </label>
                <input
                  id="deliveryDate"
                  type="date"
                  className="cn-input"
                  value={formData.deliveryDate}
                  onChange={(e) => setField('deliveryDate', e.target.value)}
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <div className="mb-2 flex items-center justify-between text-sm text-[#F7F2EA]">
                <label htmlFor="notes">{f.notesLabel}</label>
                <span className="text-xs text-[#D6C5B1] tabular-nums">
                  {formData.notes.length} {f.charCountSuffix}
                </span>
              </div>
              <textarea
                id="notes"
                rows={3}
                maxLength={MAX_LONG_TEXT_LENGTH}
                className="cn-input !py-3"
                value={formData.notes}
                onChange={(e) => setField('notes', e.target.value)}
                placeholder={f.notesPlaceholder}
              />
              {errors.notes && (
                <p role="alert" className="mt-1.5 text-xs text-[#F5E9E8] underline decoration-[#D6C5B1]">
                  {errors.notes}
                </p>
              )}
            </div>
          </div>
        )}

        {/* STEP 4: CLIENT CONTACT INFO */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="font-script text-3xl sm:text-4xl text-[#F7F2EA]">
              {f.contactInfoTitle}
            </h2>

            <div className="space-y-5">
              <div>
                <label htmlFor="fullName" className="mb-2 block text-sm text-[#F7F2EA]">
                  {f.fullNameLabel}
                </label>
                <input
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  className="cn-input"
                  value={formData.fullName}
                  onChange={(e) => setField('fullName', e.target.value)}
                  placeholder={f.fullNamePlaceholder}
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1.5 text-xs text-[#F5E9E8] underline decoration-[#D6C5B1]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="country" className="mb-2 block text-sm text-[#F7F2EA]">
                  {f.countryLabel}
                </label>
                <input
                  id="country"
                  type="text"
                  autoComplete="country-name"
                  className="cn-input"
                  value={formData.country}
                  onChange={(e) => setField('country', e.target.value)}
                  placeholder={f.countryPlaceholder}
                />
              </div>

              <div>
                <label htmlFor="whatsappNumber" className="mb-2 block text-sm text-[#F7F2EA]">
                  {f.whatsappNumberLabel}
                </label>
                <input
                  id="whatsappNumber"
                  type="tel"
                  dir="ltr"
                  autoComplete="tel"
                  className="cn-input tabular-nums"
                  value={formData.whatsappNumber}
                  onChange={(e) => setField('whatsappNumber', e.target.value)}
                  placeholder={f.whatsappNumberPlaceholder}
                />
                {errors.whatsappNumber && (
                  <p role="alert" className="mt-1.5 text-xs text-[#F5E9E8] underline decoration-[#D6C5B1]">
                    {errors.whatsappNumber}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: REVIEW & SEND TO WHATSAPP */}
        {step === 5 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="font-script text-3xl sm:text-4xl text-[#F7F2EA]">
                {f.reviewTitle}
              </h2>
              <p className="text-sm text-[#D8BFC3]">{f.reviewSubtitle}</p>
            </div>

            <div className="space-y-4">
              {/* Summary Block: Service & Details */}
              <div className="rounded-[24px] border border-[#D6C5B1]/25 bg-[#36080F]/65 p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wider text-[#D6C5B1]">
                    {copy.whatsapp.sectionService}
                  </span>
                  <OrnamentalPillButton
                    variant="secondary"
                    showFlourish={false}
                    onClick={() => setStep(1)}
                    className="!min-h-[38px] !px-4 !py-1.5 !text-xs"
                  >
                    {f.editBtn}
                  </OrnamentalPillButton>
                </div>
                <p className="text-base font-medium text-[#F7F2EA]">
                  {selectedService?.title[lang] ?? f.notProvided}
                </p>
              </div>

              {/* Summary Block: Visual & Budget */}
              <div className="rounded-[24px] border border-[#D6C5B1]/25 bg-[#36080F]/65 p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wider text-[#D6C5B1]">
                    {copy.whatsapp.sectionPreferences}
                  </span>
                  <OrnamentalPillButton
                    variant="secondary"
                    showFlourish={false}
                    onClick={() => setStep(3)}
                    className="!min-h-[38px] !px-4 !py-1.5 !text-xs"
                  >
                    {f.editBtn}
                  </OrnamentalPillButton>
                </div>
                <div className="space-y-1 text-sm text-[#F5E9E8]/90">
                  <p>
                    <span className="text-[#D6C5B1]">{copy.whatsapp.colorsLabel}: </span>
                    {formData.selectedColors.length > 0
                      ? formData.selectedColors.map((id) => colorLabelsMap[id] ?? id).join(', ')
                      : f.notProvided}
                    {formData.otherColor.trim() ? ` · ${formData.otherColor.trim()}` : ''}
                  </p>
                  <p>
                    <span className="text-[#D6C5B1]">{copy.whatsapp.stylesLabel}: </span>
                    {formData.selectedStyles.length > 0
                      ? formData.selectedStyles.map((id) => styleLabelsMap[id] ?? id).join(', ')
                      : f.notProvided}
                    {formData.otherStyle.trim() ? ` · ${formData.otherStyle.trim()}` : ''}
                  </p>
                  {formData.budget.trim() && (
                    <p>
                      <span className="text-[#D6C5B1]">{copy.whatsapp.budgetLabel}: </span>
                      {formData.budget.trim()} {formData.currency}
                    </p>
                  )}
                </div>
              </div>

              {/* Exact WhatsApp Message Preview */}
              <div className="rounded-[24px] border border-[#D6C5B1]/25 bg-[#2A060B]/80 p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wider text-[#D6C5B1]">
                    WhatsApp
                  </span>
                  <OrnamentalPillButton
                    variant="secondary"
                    showFlourish={false}
                    onClick={() => setStep(4)}
                    className="!min-h-[38px] !px-4 !py-1.5 !text-xs"
                  >
                    {f.editBtn}
                  </OrnamentalPillButton>
                </div>
                <pre
                  data-testid="whatsapp-message-preview"
                  className="whitespace-pre-wrap font-body text-xs sm:text-sm leading-relaxed text-[#F7F2EA]/90"
                >
                  {whatsappMessage}
                </pre>
              </div>
            </div>

            <div className="rounded-[22px] border border-[#D6C5B1]/35 bg-[#4A0E17]/60 px-5 py-4 text-sm text-[#F5E9E8]">
              {f.whatsappNotice}
            </div>
          </div>
        )}

        {/* Navigation Footer Inside Form */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D6C5B1]/20 pt-6">
          {step > 1 ? (
            <OrnamentalPillButton variant="secondary" onClick={handleBack} data-testid="form-back">
              <BackArrow className="h-4 w-4 text-[#D6C5B1]" />
              <span>{f.backBtn}</span>
            </OrnamentalPillButton>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <OrnamentalPillButton variant="primary" onClick={handleNext} data-testid="form-next">
              <span>{f.nextBtn}</span>
              <NextArrow className="h-4 w-4 text-[#D6C5B1]" />
            </OrnamentalPillButton>
          ) : isReadyToSend ? (
            <OrnamentalPillLink
              href={whatsappSendUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              data-testid="form-send-whatsapp"
            >
              <MessageCircle className="h-4 w-4 text-[#D6C5B1]" />
              <span>{f.sendWhatsAppBtn}</span>
            </OrnamentalPillLink>
          ) : (
            <OrnamentalPillButton
              variant="primary"
              onClick={() => setStep(1)}
            >
              {f.editBtn}
            </OrnamentalPillButton>
          )}
        </div>
      </div>
    </section>
  );
}
