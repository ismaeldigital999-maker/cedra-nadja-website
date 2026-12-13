import type { OrderFormData, ServiceId, ValidationErrors } from '../types/studio';

export const MAX_LONG_TEXT_LENGTH = 800;

export function createInitialOrderForm(prefilledService?: ServiceId | ''): OrderFormData {
  return {
    serviceId: prefilledService ?? '',
    storeName: '',
    storeProducts: '',
    storeFeatures: '',
    presentationTopic: '',
    presentationSubject: '',
    presentationLevel: '',
    presentationSlides: '',
    presentationLanguage: '',
    presentationDeadline: '',
    weddingCoupleNames: '',
    weddingDate: '',
    weddingTime: '',
    weddingVenue: '',
    weddingLanguage: '',
    weddingMedia: '',
    registrationOrg: '',
    registrationAudience: '',
    registrationFields: '',
    registrationExpectedCount: '',
    customDescription: '',
    selectedColors: [],
    otherColor: '',
    selectedStyles: [],
    otherStyle: '',
    budget: '',
    currency: 'DZD',
    deliveryDate: '',
    notes: '',
    fullName: '',
    country: '',
    whatsappNumber: '',
  };
}

export interface ValidationMessages {
  serviceRequired: string;
  storeNameRequired: string;
  presentationTopicRequired: string;
  weddingCoupleRequired: string;
  registrationOrgRequired: string;
  customDescriptionRequired: string;
  textTooLong: string;
  fullNameRequired: string;
  whatsappRequired: string;
  whatsappInvalid: string;
}

export function isValidWhatsAppPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d+]/g, '');
  const numericOnly = digits.replace(/\+/g, '');
  return numericOnly.length >= 8 && numericOnly.length <= 16;
}

export function validateOrderStep(
  step: number,
  data: OrderFormData,
  messages: ValidationMessages
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (step === 1) {
    if (!data.serviceId) {
      errors.serviceId = messages.serviceRequired;
    }
    return errors;
  }

  if (step === 2) {
    switch (data.serviceId) {
      case 'store':
        if (!data.storeName.trim()) errors.storeName = messages.storeNameRequired;
        if (data.storeFeatures.length > MAX_LONG_TEXT_LENGTH) errors.storeFeatures = messages.textTooLong;
        break;
      case 'presentation':
        if (!data.presentationTopic.trim()) errors.presentationTopic = messages.presentationTopicRequired;
        break;
      case 'wedding':
        if (!data.weddingCoupleNames.trim()) errors.weddingCoupleNames = messages.weddingCoupleRequired;
        break;
      case 'registration':
        if (!data.registrationOrg.trim()) errors.registrationOrg = messages.registrationOrgRequired;
        if (data.registrationFields.length > MAX_LONG_TEXT_LENGTH) errors.registrationFields = messages.textTooLong;
        break;
      case 'custom':
        if (!data.customDescription.trim()) errors.customDescription = messages.customDescriptionRequired;
        if (data.customDescription.length > MAX_LONG_TEXT_LENGTH) errors.customDescription = messages.textTooLong;
        break;
      default:
        errors.serviceId = messages.serviceRequired;
        break;
    }
    return errors;
  }

  if (step === 3) {
    if (data.notes.length > MAX_LONG_TEXT_LENGTH) {
      errors.notes = messages.textTooLong;
    }
    return errors;
  }

  if (step === 4) {
    if (!data.fullName.trim()) {
      errors.fullName = messages.fullNameRequired;
    }
    if (!data.whatsappNumber.trim()) {
      errors.whatsappNumber = messages.whatsappRequired;
    } else if (!isValidWhatsAppPhone(data.whatsappNumber)) {
      errors.whatsappNumber = messages.whatsappInvalid;
    }
    return errors;
  }

  return errors;
}

export function validateAllOrderSteps(data: OrderFormData, messages: ValidationMessages): ValidationErrors {
  return {
    ...validateOrderStep(1, data, messages),
    ...validateOrderStep(2, data, messages),
    ...validateOrderStep(3, data, messages),
    ...validateOrderStep(4, data, messages),
  };
}
