import type { TemplateFieldGroup } from './templates';
import {
  YEAR_END_SMIC360_HTML,
  YEAR_END_MOONLIGHT_HTML,
  YEAR_END_PERSONAL_HTML,
} from './year-end-html';

// Festive backdrop images used by the Year-End Gratitude suite (also used as
// the dashboard card preview frames so the three variants are easy to spot).
export const YEAR_END_BG_TREE = 'https://res.cloudinary.com/dx1nrew3h/image/upload/v1797986393/elegant-christmas-tree-leaves-with-hanging-balls_1017-16706_ar6prp.jpg';
export const YEAR_END_BG_MOONLIGHT = 'https://res.cloudinary.com/dx1nrew3h/image/upload/v1797988954/realistic-merry-christmas-greeting-background-with-xmas-elements-design-vector-illustration_1017-41659_kkoel0.jpg';
export const YEAR_END_BG_SNOW = 'https://res.cloudinary.com/dx1nrew3h/image/upload/v1797987207/elegant-merry-christmas-beautiful-festival-card-design_1017-22245_ptgykp.jpg';

// ─── SMIC360 LIMITED ─────────────────────────────────────────────────────────

export const YEAR_END_SMIC360_FIELD_GROUPS: TemplateFieldGroup[] = [
  { name: 'Hero', fields: [
    { key: 'heroEyebrow', label: 'Eyebrow', type: 'text', placeholder: 'With gratitude · 2026' },
    { key: 'headline', label: 'Headline', type: 'text', placeholder: 'Thank you for being part of our 2026.' },
    { key: 'subheadline', label: 'Subheadline', type: 'textarea', placeholder: 'To the clients, partners, and friends...' },
  ]},
  { name: 'Message', fields: [
    { key: 'greeting', label: 'Greeting', type: 'text', placeholder: 'To our beloved clients, partners, and friends,' },
    { key: 'body1', label: 'Paragraph One', type: 'textarea', placeholder: 'First paragraph...' },
    { key: 'body2', label: 'Paragraph Two', type: 'textarea', placeholder: 'Second paragraph...' },
    { key: 'body3', label: 'Paragraph Three', type: 'textarea', placeholder: 'Third paragraph...' },
    { key: 'motto1', label: 'Motto Line 1', type: 'text', placeholder: 'Building Foundations' },
    { key: 'motto2', label: 'Motto Line 2', type: 'text', placeholder: 'Branding Futures' },
    { key: 'motto3', label: 'Motto Line 3', type: 'text', placeholder: 'Connecting Markets' },
    { key: 'body4', label: 'Paragraph Four', type: 'textarea', placeholder: 'We wish you and your loved ones...' },
    { key: 'signoff', label: 'Sign-off', type: 'text', placeholder: 'From all of us at SMIC360,' },
    { key: 'signerName', label: 'Signer Name', type: 'text', placeholder: 'Christiana Akua Feyie Yeboaa Okyere' },
    { key: 'signerTitle', label: 'Signer Title', type: 'text', placeholder: 'Founder & CEO, SMIC360 Limited' },
  ]},
  { name: 'Call to Action', fields: [
    { key: 'ctaEyebrow', label: 'CTA Eyebrow', type: 'text', placeholder: 'Looking ahead' },
    { key: 'ctaHeading', label: 'CTA Heading', type: 'text', placeholder: 'Let’s build what’s next — together.' },
    { key: 'ctaBody', label: 'CTA Body', type: 'textarea', placeholder: 'Planning for 2027?...' },
    { key: 'ctaButton', label: 'Button Text', type: 'text', placeholder: 'Start a conversation' },
  ]},
];

export const YEAR_END_SMIC360_VALUES: Record<string, string> = {
  heroEyebrow: 'With gratitude · 2026',
  headline: 'Thank you for being part of our 2026.',
  subheadline: 'To the clients, partners, and friends who trusted us to help build what comes next.',
  greeting: 'To our beloved clients, partners, and friends,',
  body1: 'As 2026 draws to a close, thank you for choosing SMIC360.',
  body2: 'It has been a pleasure getting to know the people behind your brands and working alongside you this year. From the first idea to the finished campaign, from plans on paper to places people now call home, your trust has meant everything to us.',
  body3: 'Wherever the festive season finds you, we hope you have time to slow down, enjoy the company of those you love, and look back with pride on what you’ve achieved.',
  motto1: 'Building Foundations',
  motto2: 'Branding Futures',
  motto3: 'Connecting Markets',
  body4: 'We wish you and your loved ones a joyful holiday season and a happy, fulfilling 2027.',
  signoff: 'From all of us at SMIC360,',
  signerName: 'Christiana Akua Feyie Yeboaa Okyere',
  signerTitle: 'Founder & CEO, SMIC360 Limited',
  ctaEyebrow: 'Looking ahead',
  ctaHeading: 'Let’s build what’s next — together.',
  ctaBody: 'Planning for 2027? We’d love to hear what’s ahead for you and explore how we can help bring it to life.',
  ctaButton: 'Start a conversation',
};

// ─── MOONLIGHT SHIPPING ──────────────────────────────────────────────────────

export const YEAR_END_MOONLIGHT_FIELD_GROUPS: TemplateFieldGroup[] = [
  { name: 'Hero', fields: [
    { key: 'heroEyebrow', label: 'Eyebrow', type: 'text', placeholder: 'With gratitude · 2026' },
    { key: 'headline', label: 'Headline', type: 'text', placeholder: 'Thank you for being part of our' },
    { key: 'year', label: 'Italic Year', type: 'text', placeholder: '2026' },
    { key: 'subheadline', label: 'Subheadline', type: 'textarea', placeholder: 'To our clients, partners, and friends...' },
  ]},
  { name: 'Message', fields: [
    { key: 'greeting', label: 'Greeting', type: 'text', placeholder: 'To our beloved clients, partners, and friends,' },
    { key: 'body1', label: 'Paragraph One', type: 'textarea', placeholder: 'First paragraph...' },
    { key: 'body2', label: 'Paragraph Two', type: 'textarea', placeholder: 'Second paragraph...' },
    { key: 'body3', label: 'Paragraph Three', type: 'textarea', placeholder: 'Third paragraph...' },
    { key: 'quote', label: 'Pull Quote (use <br> for line breaks)', type: 'textarea', placeholder: 'Smooth seas. Clear horizons.<br>Stronger partnerships.' },
    { key: 'body4', label: 'Paragraph Four', type: 'textarea', placeholder: 'We wish you and your loved ones...' },
    { key: 'signoff', label: 'Sign-off', type: 'text', placeholder: 'From all of us at Moonlight Shipping,' },
    { key: 'signature', label: 'Signature Wordmark', type: 'text', placeholder: 'Christiana' },
    { key: 'signerName', label: 'Signer Name', type: 'text', placeholder: 'Christiana Akua Feyie Yeboaa Okyere' },
    { key: 'signerTitle', label: 'Signer Title', type: 'text', placeholder: 'Strategic Advisor, Moonlight Shipping' },
  ]},
  { name: 'Call to Action', fields: [
    { key: 'ctaEyebrow', label: 'CTA Eyebrow', type: 'text', placeholder: 'Looking ahead' },
    { key: 'ctaHeading', label: 'CTA Heading', type: 'text', placeholder: 'Here’s to a brighter horizon in 2027.' },
    { key: 'ctaBody', label: 'CTA Body', type: 'textarea', placeholder: 'As we chart our course...' },
    { key: 'ctaButton', label: 'Button Text', type: 'text', placeholder: 'Connect with us' },
  ]},
];

export const YEAR_END_MOONLIGHT_VALUES: Record<string, string> = {
  heroEyebrow: 'With gratitude · 2026',
  headline: 'Thank you for being part of our',
  year: '2026',
  subheadline: 'To our clients, partners, and friends who kept us moving forward this year.',
  greeting: 'To our beloved clients, partners, and friends,',
  body1: 'As 2026 draws to a close, thank you for being part of Moonlight Shipping’s journey.',
  body2: 'It has been a pleasure getting to know the people behind the businesses we serve and working alongside you this year. Your trust, patience, and partnership have carried us forward — and we are grateful for every relationship built along the way.',
  body3: 'Wherever the festive season finds you, we hope you have time to slow down, enjoy the company of those you love, and look back with pride on what you’ve achieved.',
  quote: 'Smooth seas. Clear horizons.<br>Stronger partnerships.',
  body4: 'We wish you and your loved ones a joyful holiday season, calm waters, and a prosperous, fulfilling 2027.',
  signoff: 'From all of us at Moonlight Shipping,',
  signature: 'Christiana',
  signerName: 'Christiana Akua Feyie Yeboaa Okyere',
  signerTitle: 'Strategic Advisor, Moonlight Shipping',
  ctaEyebrow: 'Looking ahead',
  ctaHeading: 'Here’s to a brighter horizon in 2027.',
  ctaBody: 'As we chart our course for the year ahead, we’d love to hear from you. Reach out anytime — we’re always glad to connect.',
  ctaButton: 'Connect with us',
};

// ─── CHRISTIANA (PERSONAL BRAND) ─────────────────────────────────────────────

export const YEAR_END_PERSONAL_FIELD_GROUPS: TemplateFieldGroup[] = [
  { name: 'Hero', fields: [
    { key: 'heroEyebrow', label: 'Eyebrow', type: 'text', placeholder: 'With gratitude · 2026' },
    { key: 'headline', label: 'Headline', type: 'text', placeholder: 'Thank you for being part of my' },
    { key: 'year', label: 'Italic Year', type: 'text', placeholder: '2026' },
    { key: 'subheadline', label: 'Subheadline', type: 'textarea', placeholder: 'To the clients, collaborators, and community...' },
  ]},
  { name: 'Message', fields: [
    { key: 'greeting', label: 'Greeting', type: 'text', placeholder: 'To my beloved friends, clients, and community,' },
    { key: 'body1', label: 'Paragraph One', type: 'textarea', placeholder: 'First paragraph...' },
    { key: 'body2', label: 'Paragraph Two', type: 'textarea', placeholder: 'Second paragraph...' },
    { key: 'body3', label: 'Paragraph Three', type: 'textarea', placeholder: 'Third paragraph...' },
    { key: 'quote', label: 'Pull Quote', type: 'textarea', placeholder: 'Here’s to building boldly, leading with purpose, and growing together in 2027.' },
    { key: 'body4', label: 'Paragraph Four', type: 'textarea', placeholder: 'I wish you and your loved ones...' },
    { key: 'signoff', label: 'Sign-off', type: 'text', placeholder: 'With warmth and gratitude,' },
    { key: 'signature', label: 'Signature Wordmark', type: 'text', placeholder: 'Christiana' },
    { key: 'signerName', label: 'Signer Name', type: 'text', placeholder: 'Christiana Akua Feyie Yeboaa Okyere' },
    { key: 'signerTitle', label: 'Signer Title', type: 'text', placeholder: 'Corporate Executive · Entrepreneur · Growth Strategist' },
  ]},
  { name: 'Call to Action', fields: [
    { key: 'ctaEyebrow', label: 'CTA Eyebrow', type: 'text', placeholder: 'Stay close in 2027' },
    { key: 'ctaHeading', label: 'CTA Heading', type: 'text', placeholder: 'Let’s keep the conversation going.' },
    { key: 'ctaBody', label: 'CTA Body', type: 'textarea', placeholder: 'Follow along, share an idea, or simply say hello...' },
    { key: 'ctaButton', label: 'Button Text', type: 'text', placeholder: 'Say hello' },
  ]},
];

export const YEAR_END_PERSONAL_VALUES: Record<string, string> = {
  heroEyebrow: 'With gratitude · 2026',
  headline: 'Thank you for being part of my',
  year: '2026',
  subheadline: 'To the clients, collaborators, and community who made this year meaningful.',
  greeting: 'To my beloved friends, clients, and community,',
  body1: 'As 2026 draws to a close, I find myself thinking of the people who made this year what it was — and I want to say thank you.',
  body2: 'Whether we worked together, exchanged ideas, or simply followed along from afar, your trust, encouragement, and belief in me meant more than you know. This year reminded me that behind every milestone are people, and I am deeply grateful for each of you.',
  body3: 'Wherever the festive season finds you, I hope you have time to slow down, enjoy the company of those you love, and look back with pride on all you’ve achieved.',
  quote: 'Here’s to building boldly, leading with purpose, and growing together in 2027.',
  body4: 'I wish you and your loved ones a joyful holiday season and a purposeful, fulfilling 2027.',
  signoff: 'With warmth and gratitude,',
  signature: 'Christiana',
  signerName: 'Christiana Akua Feyie Yeboaa Okyere',
  signerTitle: 'Corporate Executive · Entrepreneur · Growth Strategist',
  ctaEyebrow: 'Stay close in 2027',
  ctaHeading: 'Let’s keep the conversation going.',
  ctaBody: 'Follow along, share an idea, or simply say hello — I’d love to hear from you.',
  ctaButton: 'Say hello',
};

// ─── RENDERERS ───────────────────────────────────────────────────────────────

function fillYearEndTokens(html: string, defaults: Record<string, string>, v: Record<string, string>): string {
  return html.replace(/%%(\w+)%%/g, (_match, key: string) => {
    const value = v[key] ?? defaults[key] ?? '';
    return value;
  });
}

export function rYearEndSmic360(v: Record<string, string>): string {
  return fillYearEndTokens(YEAR_END_SMIC360_HTML, YEAR_END_SMIC360_VALUES, v);
}

export function rYearEndMoonlight(v: Record<string, string>): string {
  return fillYearEndTokens(YEAR_END_MOONLIGHT_HTML, YEAR_END_MOONLIGHT_VALUES, v);
}

export function rYearEndPersonal(v: Record<string, string>): string {
  return fillYearEndTokens(YEAR_END_PERSONAL_HTML, YEAR_END_PERSONAL_VALUES, v);
}
