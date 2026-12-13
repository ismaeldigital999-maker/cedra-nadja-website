import type { Language, OrderFormData } from '../types/studio';

export const WHATSAPP_BASE_URL = 'https://wa.me/213777341071';

export interface WhatsAppLabels {
  greeting: string;
  directServicePrefix: string;
  directProjectPrefix: string;
  directGeneral: string;
  sectionClient: string;
  sectionService: string;
  sectionDetails: string;
  sectionPreferences: string;
  sectionNotes: string;
  closing: string;
  serviceLabel: string;
  nameLabel: string;
  countryLabel: string;
  whatsappLabel: string;
  storeName: string;
  storeProducts: string;
  storeFeatures: string;
  presentationTopic: string;
  presentationSubject: string;
  presentationLevel: string;
  presentationSlides: string;
  presentationLanguage: string;
  presentationDeadline: string;
  weddingCoupleNames: string;
  weddingDate: string;
  weddingTime: string;
  weddingVenue: string;
  weddingLanguage: string;
  weddingMedia: string;
  registrationOrg: string;
  registrationAudience: string;
  registrationFields: string;
  registrationExpectedCount: string;
  customDescription: string;
  colorsLabel: string;
  otherColorLabel: string;
  stylesLabel: string;
  otherStyleLabel: string;
  budgetLabel: string;
  deliveryDateLabel: string;
}

export interface WhatsAppContext {
  lang: Language;
  labels: WhatsAppLabels;
  serviceTitle: string;
  colorLabelsMap: Record<string, string>;
  styleLabelsMap: Record<string, string>;
}

function pushIfFilled(lines: string[], label: string, value: string | undefined) {
  const trimmed = value?.trim();
  if (trimmed) {
    lines.push(`${label}: ${trimmed}`);
  }
}

export function buildOrderWhatsAppMessage(data: OrderFormData, ctx: WhatsAppContext): string {
  const { labels } = ctx;
  const lines: string[] = [labels.greeting, ''];

  lines.push(`— ${labels.sectionClient} —`);
  pushIfFilled(lines, labels.nameLabel, data.fullName);
  pushIfFilled(lines, labels.countryLabel, data.country);
  pushIfFilled(lines, labels.whatsappLabel, data.whatsappNumber);
  lines.push('');

  lines.push(`— ${labels.sectionService} —`);
  pushIfFilled(lines, labels.serviceLabel, ctx.serviceTitle);
  lines.push('');

  const detailLines: string[] = [];
  if (data.serviceId === 'store') {
    pushIfFilled(detailLines, labels.storeName, data.storeName);
    pushIfFilled(detailLines, labels.storeProducts, data.storeProducts);
    pushIfFilled(detailLines, labels.storeFeatures, data.storeFeatures);
  } else if (data.serviceId === 'presentation') {
    pushIfFilled(detailLines, labels.presentationTopic, data.presentationTopic);
    pushIfFilled(detailLines, labels.presentationSubject, data.presentationSubject);
    pushIfFilled(detailLines, labels.presentationLevel, data.presentationLevel);
    pushIfFilled(detailLines, labels.presentationSlides, data.presentationSlides);
    pushIfFilled(detailLines, labels.presentationLanguage, data.presentationLanguage);
    pushIfFilled(detailLines, labels.presentationDeadline, data.presentationDeadline);
  } else if (data.serviceId === 'wedding') {
    pushIfFilled(detailLines, labels.weddingCoupleNames, data.weddingCoupleNames);
    pushIfFilled(detailLines, labels.weddingDate, data.weddingDate);
    pushIfFilled(detailLines, labels.weddingTime, data.weddingTime);
    pushIfFilled(detailLines, labels.weddingVenue, data.weddingVenue);
    pushIfFilled(detailLines, labels.weddingLanguage, data.weddingLanguage);
    pushIfFilled(detailLines, labels.weddingMedia, data.weddingMedia);
  } else if (data.serviceId === 'registration') {
    pushIfFilled(detailLines, labels.registrationOrg, data.registrationOrg);
    pushIfFilled(detailLines, labels.registrationAudience, data.registrationAudience);
    pushIfFilled(detailLines, labels.registrationFields, data.registrationFields);
    pushIfFilled(detailLines, labels.registrationExpectedCount, data.registrationExpectedCount);
  } else if (data.serviceId === 'custom') {
    pushIfFilled(detailLines, labels.customDescription, data.customDescription);
  }

  if (detailLines.length > 0) {
    lines.push(`— ${labels.sectionDetails} —`, ...detailLines, '');
  }

  const prefLines: string[] = [];
  const chosenColors = data.selectedColors
    .map((id) => ctx.colorLabelsMap[id] ?? id)
    .filter(Boolean);
  if (chosenColors.length > 0) {
    prefLines.push(`${labels.colorsLabel}: ${chosenColors.join(', ')}`);
  }
  pushIfFilled(prefLines, labels.otherColorLabel, data.otherColor);

  const chosenStyles = data.selectedStyles
    .map((id) => ctx.styleLabelsMap[id] ?? id)
    .filter(Boolean);
  if (chosenStyles.length > 0) {
    prefLines.push(`${labels.stylesLabel}: ${chosenStyles.join(', ')}`);
  }
  pushIfFilled(prefLines, labels.otherStyleLabel, data.otherStyle);

  if (data.budget.trim()) {
    prefLines.push(`${labels.budgetLabel}: ${data.budget.trim()} ${data.currency}`);
  }
  pushIfFilled(prefLines, labels.deliveryDateLabel, data.deliveryDate);

  if (prefLines.length > 0) {
    lines.push(`— ${labels.sectionPreferences} —`, ...prefLines, '');
  }

  if (data.notes.trim()) {
    lines.push(`— ${labels.sectionNotes} —`, data.notes.trim(), '');
  }

  lines.push(labels.closing);
  return lines.join('\n');
}

export function buildDirectWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function buildServiceInquiryUrl(labels: WhatsAppLabels, serviceTitle?: string): string {
  const message = serviceTitle
    ? `${labels.directServicePrefix} ${serviceTitle}`
    : labels.directGeneral;
  return buildDirectWhatsAppUrl(message);
}

export function buildProjectInquiryUrl(labels: WhatsAppLabels, projectTitle: string): string {
  const message = `${labels.directProjectPrefix} ${projectTitle}`;
  return buildDirectWhatsAppUrl(message);
}
