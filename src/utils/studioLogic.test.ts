import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPath, getDirection, parseRoute, switchLanguageInPath } from './routing';
import { createInitialOrderForm, validateOrderStep } from './formValidation';
import {
  buildOrderWhatsAppMessage,
  buildDirectWhatsAppUrl,
  buildServiceInquiryUrl,
  WHATSAPP_BASE_URL,
} from './whatsapp';
import { COLOR_SWATCHES, DESIGN_STYLE_OPTIONS, SERVICES, UI_COPY } from '../config/studioConfig';

test('routing parses EN/FR/AR and preserves subpaths when switching language', () => {
  assert.deepEqual(parseRoute('/'), { lang: 'en', page: 'home' });
  assert.deepEqual(parseRoute('/fr/services/wedding-invitations'), {
    lang: 'fr',
    page: 'service-detail',
    slug: 'wedding-invitations',
  });
  assert.deepEqual(parseRoute('/ar/portfolio'), { lang: 'ar', page: 'portfolio' });
  assert.equal(getDirection('ar'), 'rtl');
  assert.equal(getDirection('en'), 'ltr');
  assert.equal(buildPath('fr', 'order'), '/fr/order');
  assert.equal(
    switchLanguageInPath('/en/services/store-websites', 'ar'),
    '/ar/services/store-websites'
  );
});

test('form validation enforces required service-specific fields and contact info', () => {
  const msgs = UI_COPY.en.validation;
  const form = createInitialOrderForm();

  // Step 1 requires service
  assert.ok(validateOrderStep(1, form, msgs).serviceId);
  form.serviceId = 'wedding';
  assert.deepEqual(validateOrderStep(1, form, msgs), {});

  // Step 2 requires couple names for wedding
  assert.ok(validateOrderStep(2, form, msgs).weddingCoupleNames);
  form.weddingCoupleNames = 'Lina & Yanis';
  assert.deepEqual(validateOrderStep(2, form, msgs), {});

  // Step 3 allows empty optional colors/style, rejects >800 char notes
  assert.deepEqual(validateOrderStep(3, form, msgs), {});
  form.notes = 'a'.repeat(801);
  assert.ok(validateOrderStep(3, form, msgs).notes);
  form.notes = 'Soft candlelight feel';
  assert.deepEqual(validateOrderStep(3, form, msgs), {});

  // Step 4 validates name and phone
  assert.ok(validateOrderStep(4, form, msgs).fullName);
  assert.ok(validateOrderStep(4, form, msgs).whatsappNumber);
  form.fullName = 'Amira Mansouri';
  form.whatsappNumber = '123';
  assert.ok(validateOrderStep(4, form, msgs).whatsappNumber);
  form.whatsappNumber = '+213 555 12 34 56';
  assert.deepEqual(validateOrderStep(4, form, msgs), {});
});

test('WhatsApp message omits empty optional fields and encodes properly in all 3 languages', () => {
  const colorMap = Object.fromEntries(COLOR_SWATCHES.map((c) => [c.id, c.label.ar]));
  const styleMap = Object.fromEntries(DESIGN_STYLE_OPTIONS.map((s) => [s.id, s.label.ar]));
  const service = SERVICES.find((s) => s.id === 'store')!;

  const form = createInitialOrderForm('store');
  form.fullName = 'سارة بن علي';
  form.whatsappNumber = '+213 770 11 22 33';
  form.storeName = 'متجر الياسمين';
  form.selectedColors = ['dark-oxblood', 'champagne-gold'];
  form.otherColor = 'أبيض لؤلؤي';
  form.selectedStyles = ['luxury-editorial'];
  form.budget = '65000';
  form.currency = 'DZD';

  const msg = buildOrderWhatsAppMessage(form, {
    lang: 'ar',
    labels: UI_COPY.ar.whatsapp,
    serviceTitle: service.title.ar,
    colorLabelsMap: colorMap,
    styleLabelsMap: styleMap,
  });

  assert.match(msg, /مرحباً سيدرا نادية/);
  assert.match(msg, /متجر الياسمين/);
  assert.match(msg, /عنابي داكن/);
  assert.match(msg, /أبيض لؤلؤي/);
  assert.match(msg, /65000 DZD/);
  // Optional empty fields omitted
  assert.doesNotMatch(msg, /البلد:/);
  assert.doesNotMatch(msg, /تاريخ التسليم المفضل:/);

  const url = buildDirectWhatsAppUrl(msg);
  assert.ok(url.startsWith(`${WHATSAPP_BASE_URL}?text=`));

  const inquiryUrl = buildServiceInquiryUrl(UI_COPY.fr.whatsapp, 'Boutiques en Ligne');
  assert.ok(inquiryUrl.includes(encodeURIComponent('Boutiques en Ligne')));
});
