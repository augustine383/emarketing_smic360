
import {
  YEAR_END_BG_TREE,
  YEAR_END_BG_MOONLIGHT,
  YEAR_END_BG_SNOW,
  YEAR_END_SMIC360_FIELD_GROUPS,
  YEAR_END_SMIC360_VALUES,
  YEAR_END_MOONLIGHT_FIELD_GROUPS,
  YEAR_END_MOONLIGHT_VALUES,
  YEAR_END_PERSONAL_FIELD_GROUPS,
  YEAR_END_PERSONAL_VALUES,
  rYearEndSmic360,
  rYearEndMoonlight,
  rYearEndPersonal,
} from './year-end-templates';

export interface TemplateField {
  key: string;
  label: string;
  type: 'text' | 'textarea';
  placeholder?: string;
}

export interface TemplateFieldGroup {
  name: string;
  fields: TemplateField[];
}

export interface EmailTemplate {
  id: string;
  title: string;
  category: string;
  fieldGroups: TemplateFieldGroup[];
  values: Record<string, string>;
  html: string;
  /** Featured templates are highlighted on their card and sorted to the front. */
  featured?: boolean;
  /** Optional background image (public URL) for this template's dashboard preview frame. */
  previewBackground?: string;
}

const LOGO_URL = "https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg";

const SMIC = {
  bg: '#050505',
  card: '#0C0C0C',
  gold: '#C9963A',
  goldLight: '#E8C06A',
  text: '#F5F0E8',
  muted: '#888',
  dim: '#555',
  border: 'rgba(201,150,58,0.15)',
  borderLight: 'rgba(201,150,58,0.1)',
  address: '1st Floor, Verostina House, Opp. DSTV Office, Community 18, Off Spintex Road, Accra, Ghana',
  phone: '+233 20 336 1155 | +233 30 292 5478',
  email: 'christie@smic360.com',
  website: 'smic360.com',
  tagline: 'Building Foundations. Branding Futures. Connecting Markets.',
};

function renderSeal(): string {
  const now = new Date();
  const ts = now.toISOString().replace('T', ' ').replace(/\.\d+Z/, ' UTC');
  const id = `SMIC-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}`;
  return `<div style="margin-top:40px;padding:20px 28px;background:#0C0C0C;border:1px solid rgba(201,150,58,0.12);text-align:center;font-family:'DM Sans',Arial,sans-serif;">
  <img src="${LOGO_URL}" alt="SMIC360" style="width:32px;height:32px;border-radius:4px;display:inline-block;vertical-align:middle;margin-right:8px;border:1px solid rgba(201,150,58,0.2);">
  <span style="font-family:'Cormorant Garamond',Georgia,serif;font-size:16px;font-weight:700;color:#C9A84C;vertical-align:middle;letter-spacing:0.5px;">SMIC360</span>
  <span style="font-size:10px;color:#555;vertical-align:middle;margin-left:6px;letter-spacing:1px;">LIMITED</span>
  <div style="margin-top:10px;font-size:9px;color:#444;letter-spacing:1.5px;text-transform:uppercase;">
    <a href="https://smic360.com" style="color:#C9A84C;text-decoration:none;">smic360.com</a>
    &nbsp;&middot;&nbsp; Generated from SMIC360 Vault
  </div>
  <div style="margin-top:6px;font-size:8px;color:#333;letter-spacing:1px;font-family:monospace;">
    ${id} &nbsp;&middot;&nbsp; ${ts}
  </div>
</div>`;
}

function injectSeal(html: string): string {
  return html.replace(/<\/body>\s*<\/html>\s*$/i, `${renderSeal()}</body></html>`);
}

const HEAD = `<meta charset="UTF-8">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,700;1,400&family=DM+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">`;

const BASE_CSS = `body{margin:0;padding:0;background:${SMIC.bg};font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased}`;
const CARD = `max-width:600px;margin:0 auto;background:${SMIC.card};border:1px solid ${SMIC.border};overflow:hidden`;
const GOLD_BTN = `display:inline-block;background:linear-gradient(135deg,${SMIC.gold},${SMIC.goldLight});color:#080808;padding:16px 40px;text-decoration:none;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase`;
const FOOTER = `padding:30px;text-align:center;color:#444;font-size:10px;letter-spacing:0.1em;border-top:1px solid ${SMIC.borderLight}`;

function footer(text?: string) {
  return `<div style="${FOOTER}">&copy; ${text || '2026 SMIC360 Limited. All rights reserved.'}</div>`;
}

function logoBlock(w = 80, mb = 20) {
  return `<img src="${LOGO_URL}" alt="SMIC360" style="width:${w}px;height:${w}px;border-radius:6%;margin-bottom:${mb}px;border:1px solid ${SMIC.border}">`;
}

function goldBar(text: string) {
  return `<div style="background:linear-gradient(135deg,${SMIC.gold},${SMIC.goldLight});padding:10px;text-align:center;font-size:10px;font-weight:700;letter-spacing:0.3em;color:#080808;text-transform:uppercase">${text}</div>`;
}

// ─── TEMPLATES ───────────────────────────────────────────────────────────────

// ─── CHRISTMAS 2026 CAMPAIGN ─────────────────────────────────────────────────

const XMAS_HOSTED_PAGE = "https://smic360-christmas-email-assets-znp51c-preview.freebuff.site/";
const XMAS_ASSET = `${XMAS_HOSTED_PAGE}assets/`;
// Festive portrait-pattern backdrop used only on the Gmail-ready variant so it is
// visually distinct from the email-platform variant (in the grid and in the email canvas).
const XMAS_FESTIVE_BG = "https://res.cloudinary.com/dwsl2ktt2/image/upload/w_640,q_75,f_jpg/v1797824025/Festive_Portrait_Christmas_Pattern_et862n.png";

// Executive portfolio (https://christie-porfolio.vercel.app/) assets and palette.
const PORTFOLIO_URL = "https://christie-porfolio.vercel.app/";
const PORTFOLIO_HERO_IMG = "https://res.cloudinary.com/dwsl2ktt2/image/upload/w_1200,q_82,f_jpg/v1781182454/hero_image_christiana_x6uiuj.png";
const PORTFOLIO_PORTRAIT_IMG = "https://res.cloudinary.com/dwsl2ktt2/image/upload/c_crop,w_760,h_821,x_0,y_0/w_400,h_432,q_82,f_jpg/v1781390574/1781390096350-019ec31f-2e91-7e91-aee6-06b8e0a27896_difmdk.png";
// Navy/gold diamond-star pattern for the portfolio card frame (inline SVG, no external asset needed).
const PORTFOLIO_PREVIEW_BG = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='460' height='460' viewBox='0 0 460 460'><rect width='460' height='460' fill='#0B1F3A'/><g fill='none' stroke='#C8A14A' stroke-opacity='.16' stroke-width='1'><path d='M0 115h460M0 345h460M115 0v460M345 0v460'/><path d='M230 0v460M0 230h460' stroke-opacity='.08'/></g><g fill='#C8A14A' fill-opacity='.55'><circle cx='115' cy='115' r='2'/><circle cx='345' cy='115' r='2'/><circle cx='115' cy='345' r='2'/><circle cx='345' cy='345' r='2'/></g><g fill='#D8B56A' fill-opacity='.5'><path d='M230 86l4 13 13 4-13 4-4 13-4-13-13-4 13-4z'/><path d='M230 316l4 13 13 4-13 4-4 13-4-13-13-4 13-4z'/></g></svg>`
)}`;

const CHRISTMAS_FIELD_GROUPS: TemplateFieldGroup[] = [
  { name: 'Hero', fields: [
    { key: 'headline', label: 'Headline', type: 'text', placeholder: 'CELEBRATING A YEAR<br>OF GREAT PARTNERSHIPS' },
    { key: 'offer', label: 'Offer Plate', type: 'text', placeholder: 'e.g. 20% OFF' },
    { key: 'tagline', label: 'Italic Tagline', type: 'text', placeholder: 'e.g. Thank you for being part of our 2026' },
  ]},
  { name: 'Christmas Message', fields: [
    { key: 'greeting', label: 'Greeting', type: 'text', placeholder: 'e.g. To our valued clients, partners and friends,' },
    { key: 'body1', label: 'Paragraph One', type: 'textarea', placeholder: 'First paragraph...' },
    { key: 'body2', label: 'Paragraph Two', type: 'textarea', placeholder: 'Second paragraph...' },
    { key: 'closing', label: 'Closing Line', type: 'text', placeholder: 'e.g. Merry Christmas and a Prosperous New Year!' },
  ]},
];

const CHRISTMAS_VALUES: Record<string, string> = {
  headline: 'CELEBRATING A YEAR<br>OF GREAT PARTNERSHIPS',
  offer: '20% OFF',
  tagline: 'Thank you for being part of our 2026',
  greeting: 'To our valued clients, partners and friends,',
  body1: 'As 2026 draws to a close, thank you for choosing SMIC360. Your trust and partnership have made this year meaningful.',
  body2: 'May this Christmas bring you joy, peace and beautiful moments with those who matter most. We look forward to achieving even greater things together in 2027.',
  closing: 'Merry Christmas and a Prosperous New Year!',
};

const CHRISTMAS_PORTFOLIO_FIELD_GROUPS: TemplateFieldGroup[] = [
  { name: 'Hero', fields: [
    { key: 'headline', label: 'Headline (use <br> for line breaks)', type: 'text', placeholder: 'BUILDING BUSINESSES.<br>TRANSFORMING ORGANIZATIONS.' },
    { key: 'tagline', label: 'Seasonal Tagline', type: 'text', placeholder: 'Season’s Greetings from Christiana Akua Feyie Yeboaa Okyere' },
  ]},
  { name: 'Christmas Message', fields: [
    { key: 'greeting', label: 'Greeting', type: 'text', placeholder: 'e.g. To our valued clients, partners and friends,' },
    { key: 'body1', label: 'Paragraph One', type: 'textarea', placeholder: 'First paragraph...' },
    { key: 'body2', label: 'Paragraph Two', type: 'textarea', placeholder: 'Second paragraph...' },
    { key: 'closing', label: 'Closing Line', type: 'text', placeholder: 'e.g. Merry Christmas and a Prosperous New Year!' },
  ]},
  { name: 'Portfolio Profile', fields: [
    { key: 'roleTitle', label: 'Executive Title', type: 'text', placeholder: 'Corporate Executive | Entrepreneur | Growth Strategist' },
    { key: 'bio', label: 'Short Bio', type: 'textarea', placeholder: 'Short executive biography...' },
    { key: 'stat1Value', label: 'Stat 1 Value', type: 'text', placeholder: 'e.g. 20+' },
    { key: 'stat1Label', label: 'Stat 1 Label', type: 'text', placeholder: 'e.g. Years of Leadership' },
    { key: 'stat2Value', label: 'Stat 2 Value', type: 'text', placeholder: 'e.g. 6' },
    { key: 'stat2Label', label: 'Stat 2 Label', type: 'text', placeholder: 'e.g. Industries Served' },
    { key: 'stat3Value', label: 'Stat 3 Value', type: 'text', placeholder: 'e.g. GHS 31M' },
    { key: 'stat3Label', label: 'Stat 3 Label', type: 'text', placeholder: 'e.g. Cumulative Sales' },
    { key: 'quote', label: 'Leadership Quote', type: 'textarea', placeholder: 'Growth does not happen by chance...' },
    { key: 'cta', label: 'Button Text', type: 'text', placeholder: 'e.g. Explore My Portfolio' },
  ]},
];

const CHRISTMAS_PORTFOLIO_VALUES: Record<string, string> = {
  headline: 'BUILDING BUSINESSES.<br>TRANSFORMING ORGANIZATIONS.',
  tagline: 'Season’s Greetings from Christiana Akua Feyie Yeboaa Okyere',
  greeting: CHRISTMAS_VALUES.greeting,
  body1: CHRISTMAS_VALUES.body1,
  body2: CHRISTMAS_VALUES.body2,
  closing: CHRISTMAS_VALUES.closing,
  roleTitle: 'Corporate Executive | Entrepreneur | Growth Strategist',
  bio: 'Christiana Akua Feyie Yeboaa Okyere is a Corporate Executive, Entrepreneur and Growth Strategist with more than 20 years of experience leading businesses, driving organisational transformation and creating sustainable growth across Africa.',
  stat1Value: '20+',
  stat1Label: 'Years of Leadership',
  stat2Value: '6',
  stat2Label: 'Industries Served',
  stat3Value: 'GHS 31M',
  stat3Label: 'Cumulative Sales',
  quote: 'Growth does not happen by chance. It happens when vision, leadership, discipline, and execution come together.',
  cta: 'Explore My Portfolio',
};

export const DEFAULT_TEMPLATES: EmailTemplate[] = [

  // ═══════════════════════════════════════════════════════════════════════════
  // GENERAL
  // ═══════════════════════════════════════════════════════════════════════════

  // ─── SEASONAL CAMPAIGNS ──────────────────────────────────────────────────
  // Christmas 2026 is shipped in two variants:
  //   • platform — for Mailchimp / email platforms (merge tags: ARCHIVE, UPDATE_PROFILE, UNSUB)
  //   • gmail    — Gmail-ready copy (hosted "view in browser" link, mailto preferences / unsubscribe)
  // Both load artwork from the public HTTPS asset host so previews are complete inside the vault.

  {
    id: 'christmas-2026-platform',
    title: 'Christmas 2026 — Email Platform',
    category: 'Seasonal',
    featured: true,
    fieldGroups: CHRISTMAS_FIELD_GROUPS,
    values: { ...CHRISTMAS_VALUES },
    html: '',
  },

  {
    id: 'christmas-2026-gmail',
    title: 'Christmas 2026 — Gmail Ready',
    category: 'Seasonal',
    featured: true,
    previewBackground: XMAS_FESTIVE_BG,
    fieldGroups: CHRISTMAS_FIELD_GROUPS,
    values: { ...CHRISTMAS_VALUES },
    html: '',
  },

  {
    id: 'christmas-2026-portfolio',
    title: 'Christmas 2026 — Christiana Okyere Portfolio',
    category: 'Seasonal',
    featured: true,
    previewBackground: PORTFOLIO_PREVIEW_BG,
    fieldGroups: CHRISTMAS_PORTFOLIO_FIELD_GROUPS,
    values: { ...CHRISTMAS_PORTFOLIO_VALUES },
    html: '',
  },

  // ─── YEAR-END GRATITUDE SUITE (2026 → 2027) ──────────────────────────────
  // Three send-ready 600px table-based emails from christiana-year-end-emails:
  // SMIC360 Limited (charcoal + signal yellow), Moonlight Shipping (midnight +
  // gold) and Christiana's personal brand (cream + ink + gold). Banner/portrait
  // artwork is served from this repo's public/ folder via jsDelivr; the festive
  // backgrounds are hosted on Cloudinary. Copy is editable field-by-field.

  {
    id: 'year-end-2026-smic360',
    title: 'Year-End 2026 — SMIC360 Limited',
    category: 'Seasonal',
    featured: true,
    previewBackground: YEAR_END_BG_TREE,
    fieldGroups: YEAR_END_SMIC360_FIELD_GROUPS,
    values: { ...YEAR_END_SMIC360_VALUES },
    html: '',
  },

  {
    id: 'year-end-2026-moonlight',
    title: 'Year-End 2026 — Moonlight Shipping',
    category: 'Seasonal',
    featured: true,
    previewBackground: YEAR_END_BG_MOONLIGHT,
    fieldGroups: YEAR_END_MOONLIGHT_FIELD_GROUPS,
    values: { ...YEAR_END_MOONLIGHT_VALUES },
    html: '',
  },

  {
    id: 'year-end-2026-personal',
    title: 'Year-End 2026 — Christiana (Personal)',
    category: 'Seasonal',
    featured: true,
    previewBackground: YEAR_END_BG_SNOW,
    fieldGroups: YEAR_END_PERSONAL_FIELD_GROUPS,
    values: { ...YEAR_END_PERSONAL_VALUES },
    html: '',
  },

  {
    id: 'welcome',
    title: 'Client Welcome',
    category: 'General',
    fieldGroups: [
      { name: 'Client Info', fields: [
        { key: 'clientName', label: 'Client Name', type: 'text', placeholder: 'e.g. Mr. Kwame Mensah' },
        { key: 'projectType', label: 'Project Type', type: 'text', placeholder: 'e.g. Branding & Campaign Execution' },
      ]},
      { name: 'Message', fields: [
        { key: 'heading', label: 'Heading', type: 'text', placeholder: 'Welcome to the SMIC360 Family' },
        { key: 'body', label: 'Body Text', type: 'textarea', placeholder: 'Personal welcome message...' },
      ]},
      { name: 'Call to Action', fields: [
        { key: 'cta', label: 'Button Text', type: 'text', placeholder: 'e.g. Book Your Consultation' },
        { key: 'ctaUrl', label: 'Button Link', type: 'text', placeholder: 'https://...' },
      ]},
    ],
    values: {
      clientName: 'Valued Client',
      projectType: 'Strategic Partnership',
      heading: 'Welcome to the <em>SMIC360 Family</em>',
      body: 'Thank you for choosing SMIC360 Limited as your business solutions partner. With over two decades of experience across Marketing, Real Estate, and Procurement, we are committed to engineering growth and delivering measurable results for your organisation.',
      cta: 'Book Your Consultation',
      ctaUrl: 'https://smic360.com/contact/',
    },
    html: '',
  },

  {
    id: 'invoice',
    title: 'Invoice',
    category: 'General',
    fieldGroups: [
      { name: 'Invoice Details', fields: [
        { key: 'invoiceNumber', label: 'Invoice Number', type: 'text', placeholder: 'e.g. INV-2026-0041' },
        { key: 'invoiceDate', label: 'Invoice Date', type: 'text', placeholder: 'e.g. June 20, 2026' },
        { key: 'clientName', label: 'Client Name', type: 'text', placeholder: 'e.g. Ghana National Petroleum Corporation' },
      ]},
      { name: 'Line Items', fields: [
        { key: 'item1', label: 'Item 1 Description', type: 'text', placeholder: 'e.g. 360° Brand Strategy & Corporate Identity' },
        { key: 'item1Amount', label: 'Item 1 Amount', type: 'text', placeholder: 'e.g. GH₵ 45,000.00' },
        { key: 'item2', label: 'Item 2 Description', type: 'text', placeholder: 'e.g. Digital Marketing Campaign (3 months)' },
        { key: 'item2Amount', label: 'Item 2 Amount', type: 'text', placeholder: 'e.g. GH₵ 28,500.00' },
        { key: 'item3', label: 'Item 3 Description', type: 'text', placeholder: 'e.g. Media Buying — OOH & Radio' },
        { key: 'item3Amount', label: 'Item 3 Amount', type: 'text', placeholder: 'e.g. GH₵ 15,000.00' },
        { key: 'total', label: 'Total Amount', type: 'text', placeholder: 'e.g. GH₵ 88,500.00' },
      ]},
      { name: 'Payment', fields: [
        { key: 'dueDate', label: 'Payment Due', type: 'text', placeholder: 'e.g. July 20, 2026' },
        { key: 'bankDetails', label: 'Bank Details', type: 'textarea', placeholder: 'Bank name, account number, sort code...' },
      ]},
    ],
    values: {
      invoiceNumber: 'INV-2026-0041',
      invoiceDate: 'June 20, 2026',
      clientName: 'Client Name',
      item1: '360° Brand Strategy & Corporate Identity',
      item1Amount: 'GH₵ 45,000.00',
      item2: 'Digital Marketing Campaign (3 months)',
      item2Amount: 'GH₵ 28,500.00',
      item3: 'Media Buying — OOH & Radio',
      item3Amount: 'GH₵ 15,000.00',
      total: 'GH₵ 88,500.00',
      dueDate: 'July 20, 2026',
      bankDetails: 'Standard Chartered Bank\nAccount Name: SMIC360 Limited\nAccount Number: 0123456789\nSort Code: 050110',
    },
    html: '',
  },

  {
    id: 'company-profile',
    title: 'Company Profile',
    category: 'General',
    fieldGroups: [
      { name: 'Headline', fields: [
        { key: 'headline', label: 'Gold Band Headline', type: 'text', placeholder: 'e.g. Ghana\'s Most Trusted 360° Brand Agency' },
      ]},
      { name: 'Who We Are', fields: [
        { key: 'whoHeading', label: 'Section Heading', type: 'text', placeholder: 'e.g. Your Brand\'s Growth Partner' },
        { key: 'whoBody1', label: 'History Paragraph', type: 'textarea', placeholder: 'Company history...' },
        { key: 'whoBody2', label: 'Values Paragraph', type: 'textarea', placeholder: 'Company values...' },
      ]},
      { name: 'Vision & Mission', fields: [
        { key: 'vision', label: 'Vision', type: 'textarea', placeholder: 'Company vision...' },
        { key: 'mission', label: 'Mission', type: 'textarea', placeholder: 'Company mission...' },
      ]},
      { name: 'Call to Action', fields: [
        { key: 'ctaHeading', label: 'CTA Heading', type: 'text', placeholder: 'e.g. Ready to Elevate Your Brand?' },
        { key: 'ctaSubtext', label: 'CTA Subtext', type: 'text', placeholder: 'e.g. Let\'s create something unforgettable.' },
      ]},
    ],
    values: {
      headline: "Ghana\u2019s Most Trusted 360\u00b0 Brand Agency \u2014 Delivering Real Results Since 2006",
      whoHeading: "Your Brand\u2019s Growth Partner",
      whoBody1: "Formerly Meshan-Ad Consult, SMIC360 was registered in 2006 and began formal operations in April 2009 \u2014 growing from a sole proprietorship into a fully incorporated Limited Liability Company in 2011.",
      whoBody2: "We are built on the passion to offer efficient, sustainable solutions \u2014 treating every client, staff member and supplier like family.",
      vision: "To become the Preferred Advertising Agency in Ghana and Beyond.",
      mission: "To provide quality, effective Advertising, Media and PR while investing in our people and using up-to-date technology.",
      ctaHeading: "Ready to Elevate Your Brand?",
      ctaSubtext: "Let\u2019s create something your audience will never forget.",
    },
    html: '',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ADVERTISING & MARKETING
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'campaign-proposal',
    title: 'Campaign Proposal',
    category: 'Advertising',
    fieldGroups: [
      { name: 'Client', fields: [
        { key: 'clientName', label: 'Client Name', type: 'text', placeholder: 'e.g. MTN Ghana' },
        { key: 'projectName', label: 'Project Name', type: 'text', placeholder: 'e.g. Q3 Digital Brand Campaign' },
      ]},
      { name: 'Proposal', fields: [
        { key: 'heading', label: 'Heading', type: 'text', placeholder: 'e.g. Your Campaign Blueprint' },
        { key: 'body', label: 'Overview', type: 'textarea', placeholder: 'Describe the campaign strategy...' },
      ]},
      { name: 'Deliverables', fields: [
        { key: 'deliverables', label: 'Key Deliverables', type: 'textarea', placeholder: 'List deliverables...' },
      ]},
      { name: 'Call to Action', fields: [
        { key: 'cta', label: 'Button Text', type: 'text', placeholder: 'e.g. Approve Proposal' },
        { key: 'ctaUrl', label: 'Button Link', type: 'text', placeholder: 'https://...' },
      ]},
    ],
    values: {
      clientName: 'Client Name',
      projectName: 'Campaign Project',
      heading: 'Your <em>Campaign</em> Blueprint',
      body: 'At SMIC360, we create campaigns that get results. From brand strategy to media buying, OOH, radio, and digital — we build full-funnel advertising that drives real, measurable outcomes. Below is our tailored approach for your organisation.',
      deliverables: 'Brand Strategy & Positioning Document\nCreative Concept & Visual Identity\nMedia Plan — OOH, Radio, Print & Digital\nCampaign Execution & Monitoring\nPerformance Report & Optimisation',
      cta: 'Approve Proposal',
      ctaUrl: '#',
    },
    html: '',
  },

  {
    id: 'newsletter',
    title: 'Monthly Newsletter',
    category: 'Advertising',
    fieldGroups: [
      { name: 'Issue', fields: [
        { key: 'issue', label: 'Issue Label', type: 'text', placeholder: 'e.g. Issue #12 • June 2026' },
        { key: 'intro', label: 'Introduction', type: 'textarea', placeholder: 'Opening paragraph...' },
      ]},
      { name: 'Article 1', fields: [
        { key: 'a1Tag', label: 'Category Tag', type: 'text', placeholder: 'e.g. Marketing Insight' },
        { key: 'a1Title', label: 'Article Title', type: 'text', placeholder: 'e.g. 5 Brand Strategy Mistakes to Avoid' },
        { key: 'a1Excerpt', label: 'Excerpt', type: 'textarea', placeholder: 'Brief summary...' },
      ]},
      { name: 'Article 2', fields: [
        { key: 'a2Tag', label: 'Category Tag', type: 'text', placeholder: 'e.g. Real Estate' },
        { key: 'a2Title', label: 'Article Title', type: 'text', placeholder: 'e.g. Why Phoenix Enclave Is Selling Fast' },
        { key: 'a2Excerpt', label: 'Excerpt', type: 'textarea', placeholder: 'Brief summary...' },
      ]},
      { name: 'Highlight', fields: [
        { key: 'highlight', label: 'Featured Section', type: 'textarea', placeholder: 'Featured project, win, or announcement...' },
      ]},
    ],
    values: {
      issue: 'Issue #12 • June 2026',
      intro: 'Welcome to the latest edition of SMIC360 Insights. This month we explore brand strategy lessons from our recent campaigns, share exciting updates from The Phoenix Enclave, and highlight a milestone project completion.',
      a1Tag: 'Marketing Insight',
      a1Title: '5 Brand Strategy Mistakes <em>Ghanaian Businesses</em> Make',
      a1Excerpt: 'Brand-building in Ghana\'s fast-moving market demands more than a logo and tagline. Here are the five most common pitfalls — and the strategic fixes that move the needle.',
      a2Tag: 'Real Estate Update',
      a2Title: 'The Phoenix Enclave — <em>Phase II</em> Now Open',
      a2Excerpt: 'Phase I delivered 24 units. Phase II is now accepting reservations. Discover modern gated community living on Spintex Road, Accra.',
      highlight: 'PROJECT SPOTLIGHT: Sigma Air Conditioners — We recently completed a multi-channel brand awareness campaign introducing Sigma to the Ghanaian market, spanning OOH, BTL activations, and events for Platinum Impex.',
    },
    html: '',
  },

  {
    id: 'brand-strategy-pitch',
    title: 'Brand Strategy Pitch',
    category: 'Advertising',
    fieldGroups: [
      { name: 'Client', fields: [
        { key: 'clientName', label: 'Client Name', type: 'text', placeholder: 'e.g. Cummins Ghana' },
        { key: 'industry', label: 'Industry', type: 'text', placeholder: 'e.g. Power Solutions' },
      ]},
      { name: 'Strategy', fields: [
        { key: 'heading', label: 'Heading', type: 'text', placeholder: 'e.g. Your Brand Transformation' },
        { key: 'challenge', label: 'The Challenge', type: 'textarea', placeholder: 'What the client is facing...' },
        { key: 'solution', label: 'Our Approach', type: 'textarea', placeholder: 'How SMIC360 will solve it...' },
      ]},
      { name: 'Expected Outcomes', fields: [
        { key: 'outcomes', label: 'Key Outcomes', type: 'textarea', placeholder: 'Expected results...' },
      ]},
      { name: 'Call to Action', fields: [
        { key: 'cta', label: 'Button Text', type: 'text', placeholder: 'e.g. Start Your Transformation' },
        { key: 'ctaUrl', label: 'Button Link', type: 'text', placeholder: 'https://...' },
      ]},
    ],
    values: {
      clientName: 'Client Name',
      industry: 'Industry',
      heading: 'Your Brand <em>Transformation</em> Starts Here',
      challenge: 'In competitive markets like Ghana, brands that fail to differentiate get lost in the noise. Without a clear strategy, marketing spend becomes fragmented and results become inconsistent.',
      solution: 'SMIC360 takes a 360° approach: we begin with deep consultancy, move to concept and layout, package the right media mix, and deliver with measurable results. Our team of strategists, creatives, and media specialists work as one unit for your brand.',
      outcomes: 'Clear, differentiated brand positioning\nConsistent visual identity across all touchpoints\nMeasurable increase in brand awareness\nStrategic media plan with optimised ROI\nOngoing performance monitoring and refinement',
      cta: 'Start Your Transformation',
      ctaUrl: 'https://smic360.com/contact/',
    },
    html: '',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // REAL ESTATE
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'phoenix-enclave',
    title: 'Phoenix Enclave Showcase',
    category: 'Real Estate',
    fieldGroups: [
      { name: 'Property', fields: [
        { key: 'propertyName', label: 'Property Name', type: 'text', placeholder: 'e.g. The Phoenix Enclave' },
        { key: 'location', label: 'Location', type: 'text', placeholder: 'e.g. Spintex Road, Accra' },
        { key: 'phase', label: 'Phase', type: 'text', placeholder: 'e.g. Phase II — Now Open' },
      ]},
      { name: 'Details', fields: [
        { key: 'heroText', label: 'Hero Text', type: 'text', placeholder: 'e.g. Building Foundations for the Future' },
        { key: 'body', label: 'Description', type: 'textarea', placeholder: 'Property description...' },
        { key: 'price', label: 'Starting Price', type: 'text', placeholder: 'e.g. From GH₵ 850,000' },
      ]},
      { name: 'Features', fields: [
        { key: 'features', label: 'Key Features', type: 'textarea', placeholder: 'List features...' },
      ]},
      { name: 'Call to Action', fields: [
        { key: 'cta', label: 'Button Text', type: 'text', placeholder: 'e.g. Reserve Your Unit' },
        { key: 'ctaUrl', label: 'Button Link', type: 'text', placeholder: 'https://...' },
      ]},
    ],
    values: {
      propertyName: 'The Phoenix Enclave',
      location: 'Spintex Road, Accra',
      phase: 'Phase II — Now Open',
      heroText: 'Building <em>Foundations</em> for the Future',
      body: 'Discover modern gated communities designed for the future of Ghana. The Phoenix Enclave is SMIC360\'s premier real estate offering — thoughtfully designed residential and commercial spaces built with modern architecture and premium finishes.',
      price: 'From GH₵ 850,000',
      features: 'Gated & Secured Community with 24/7 security\nModern Architecture with premium finishes\nStrategic location on Spintex Road, Accra\n24/7 Power & Water Supply\nLandscaped Gardens & Pool Access\nHigh ROI investment opportunity',
      cta: 'Reserve Your Unit',
      ctaUrl: 'https://smic360.com/the-phoenix-enclave/',
    },
    html: '',
  },

  {
    id: 'property-listing',
    title: 'Property Listing',
    category: 'Real Estate',
    fieldGroups: [
      { name: 'Listing Details', fields: [
        { key: 'propertyType', label: 'Property Type', type: 'text', placeholder: 'e.g. 3-Bedroom Luxury Villa' },
        { key: 'address', label: 'Location', type: 'text', placeholder: 'e.g. Cantonments, Accra' },
        { key: 'price', label: 'Price', type: 'text', placeholder: 'e.g. GH₵ 2,200,000' },
      ]},
      { name: 'Specifications', fields: [
        { key: 'bedrooms', label: 'Bedrooms', type: 'text', placeholder: 'e.g. 5' },
        { key: 'bathrooms', label: 'Bathrooms', type: 'text', placeholder: 'e.g. 4' },
        { key: 'area', label: 'Area', type: 'text', placeholder: 'e.g. 380 m²' },
        { key: 'description', label: 'Description', type: 'textarea', placeholder: 'Property description...' },
      ]},
      { name: 'Call to Action', fields: [
        { key: 'cta', label: 'Button Text', type: 'text', placeholder: 'e.g. Schedule a Viewing' },
        { key: 'ctaUrl', label: 'Button Link', type: 'text', placeholder: 'https://...' },
      ]},
    ],
    values: {
      propertyType: '3-Bedroom Luxury Villa',
      address: 'Cantonments, Accra',
      price: 'GH₵ 2,200,000',
      bedrooms: '5',
      bathrooms: '4',
      area: '380 m²',
      description: 'A stunning luxury villa in one of Accra\'s most prestigious neighbourhoods. Contemporary design meets premium finishes throughout, with spacious living areas flooded with natural light.',
      cta: 'Schedule a Viewing',
      ctaUrl: 'https://smic360.com/solutions/',
    },
    html: '',
  },

  {
    id: 'homestay-booking',
    title: 'Furnished Apartment Booking',
    category: 'Real Estate',
    fieldGroups: [
      { name: 'Booking', fields: [
        { key: 'propertyName', label: 'Property Name', type: 'text', placeholder: 'e.g. Christie\'s Homestay' },
        { key: 'guestName', label: 'Guest Name', type: 'text', placeholder: 'e.g. Mr. John Doe' },
        { key: 'checkIn', label: 'Check-in Date', type: 'text', placeholder: 'e.g. July 1, 2026' },
        { key: 'checkOut', label: 'Check-out Date', type: 'text', placeholder: 'e.g. July 7, 2026' },
      ]},
      { name: 'Details', fields: [
        { key: 'body', label: 'Welcome Message', type: 'textarea', placeholder: 'Welcome message for guest...' },
        { key: 'amenities', label: 'Amenities', type: 'textarea', placeholder: 'List amenities...' },
      ]},
      { name: 'Call to Action', fields: [
        { key: 'cta', label: 'Button Text', type: 'text', placeholder: 'e.g. View Booking Details' },
        { key: 'ctaUrl', label: 'Button Link', type: 'text', placeholder: 'https://...' },
      ]},
    ],
    values: {
      propertyName: 'Christie\'s Homestay — Lashibi Community 20',
      guestName: 'Valued Guest',
      checkIn: 'July 1, 2026',
      checkOut: 'July 7, 2026',
      body: 'Thank you for choosing Christie\'s Homestay for your stay in Accra. Your furnished apartment is ready and we look forward to making your visit comfortable and memorable.',
      amenities: 'Fully furnished one-bedroom apartment\nAir conditioning & WiFi\nKitchen with modern appliances\n24/7 security & parking\nProximity to beaches and commercial centres',
      cta: 'View Booking Details',
      ctaUrl: '#',
    },
    html: '',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // PROCUREMENT & SUPPLY
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'purchase-order',
    title: 'Purchase Order',
    category: 'Procurement',
    fieldGroups: [
      { name: 'Order Details', fields: [
        { key: 'poNumber', label: 'PO Number', type: 'text', placeholder: 'e.g. PO-2026-0087' },
        { key: 'orderDate', label: 'Order Date', type: 'text', placeholder: 'e.g. June 20, 2026' },
        { key: 'vendor', label: 'Vendor / Supplier', type: 'text', placeholder: 'e.g. Ashfoam Ghana Ltd' },
      ]},
      { name: 'Items', fields: [
        { key: 'item1', label: 'Item 1', type: 'text', placeholder: 'e.g. Office Furniture — Executive Desks' },
        { key: 'item1Qty', label: 'Item 1 Quantity', type: 'text', placeholder: 'e.g. 12 units' },
        { key: 'item1Price', label: 'Item 1 Unit Price', type: 'text', placeholder: 'e.g. GH₵ 3,500.00' },
        { key: 'item2', label: 'Item 2', type: 'text', placeholder: 'e.g. IT Equipment — Laptops' },
        { key: 'item2Qty', label: 'Item 2 Quantity', type: 'text', placeholder: 'e.g. 25 units' },
        { key: 'item2Price', label: 'Item 2 Unit Price', type: 'text', placeholder: 'e.g. GH₵ 8,200.00' },
        { key: 'total', label: 'Total', type: 'text', placeholder: 'e.g. GH₵ 247,000.00' },
      ]},
      { name: 'Delivery', fields: [
        { key: 'deliveryDate', label: 'Required Delivery Date', type: 'text', placeholder: 'e.g. July 15, 2026' },
        { key: 'deliveryAddress', label: 'Delivery Address', type: 'textarea', placeholder: 'Full delivery address...' },
      ]},
    ],
    values: {
      poNumber: 'PO-2026-0087',
      orderDate: 'June 20, 2026',
      vendor: 'Vendor Name',
      item1: 'Office Furniture — Executive Desks',
      item1Qty: '12 units',
      item1Price: 'GH₵ 3,500.00',
      item2: 'IT Equipment — Laptops',
      item2Qty: '25 units',
      item2Price: 'GH₵ 8,200.00',
      total: 'GH₵ 247,000.00',
      deliveryDate: 'July 15, 2026',
      deliveryAddress: 'SMIC360 Limited\n1st Floor, Verostina House\nOpp. DSTV Office, Community 18\nOff Spintex Road, Accra, Ghana',
    },
    html: '',
  },

  {
    id: 'rfq',
    title: 'Request for Quotation',
    category: 'Procurement',
    fieldGroups: [
      { name: 'RFQ Info', fields: [
        { key: 'rfqNumber', label: 'RFQ Number', type: 'text', placeholder: 'e.g. RFQ-2026-0032' },
        { key: 'issueDate', label: 'Issue Date', type: 'text', placeholder: 'e.g. June 20, 2026' },
        { key: 'closingDate', label: 'Closing Date', type: 'text', placeholder: 'e.g. July 10, 2026' },
      ]},
      { name: 'Requirements', fields: [
        { key: 'subject', label: 'Subject', type: 'text', placeholder: 'e.g. MEP Equipment Supply & Installation' },
        { key: 'description', label: 'Description', type: 'textarea', placeholder: 'Describe procurement needs...' },
        { key: 'quantity', label: 'Estimated Quantity', type: 'text', placeholder: 'e.g. As per schedule' },
        { key: 'deliveryLocation', label: 'Delivery Location', type: 'text', placeholder: 'e.g. Spintex Road, Accra' },
      ]},
      { name: 'Instructions', fields: [
        { key: 'instructions', label: 'Submission Instructions', type: 'textarea', placeholder: 'How to submit...' },
      ]},
    ],
    values: {
      rfqNumber: 'RFQ-2026-0032',
      issueDate: 'June 20, 2026',
      closingDate: 'July 10, 2026',
      subject: 'MEP Equipment Supply & Installation',
      description: 'SMIC360 Limited is seeking quotations for the supply and installation of Mechanical, Electrical & Plumbing (MEP) equipment for The Phoenix Enclave Phase II development project.',
      quantity: 'As per bill of quantities',
      deliveryLocation: 'The Phoenix Enclave, Spintex Road, Accra',
      instructions: 'Please submit your quotation via email to procurement@smic360.com with subject line "RFQ-2026-0032 Response". Quotations must include unit pricing, lead time, warranty terms, and relevant certifications. Closing date: July 10, 2026.',
    },
    html: '',
  },

  {
    id: 'procurement-confirmation',
    title: 'Procurement Confirmation',
    category: 'Procurement',
    fieldGroups: [
      { name: 'Order Info', fields: [
        { key: 'orderNumber', label: 'Order Number', type: 'text', placeholder: 'e.g. PO-2026-0087' },
        { key: 'clientName', label: 'Client / Department', type: 'text', placeholder: 'e.g. Phoenix Enclave Project Team' },
        { key: 'confirmDate', label: 'Confirmation Date', type: 'text', placeholder: 'e.g. June 22, 2026' },
      ]},
      { name: 'Details', fields: [
        { key: 'heading', label: 'Heading', type: 'text', placeholder: 'e.g. Order Confirmed' },
        { key: 'body', label: 'Message', type: 'textarea', placeholder: 'Confirmation message...' },
        { key: 'items', label: 'Items Confirmed', type: 'textarea', placeholder: 'List confirmed items...' },
      ]},
      { name: 'Timeline', fields: [
        { key: 'estimatedDelivery', label: 'Estimated Delivery', type: 'text', placeholder: 'e.g. July 15, 2026' },
        { key: 'notes', label: 'Additional Notes', type: 'textarea', placeholder: 'Any special instructions...' },
      ]},
    ],
    values: {
      orderNumber: 'PO-2026-0087',
      clientName: 'Project Team',
      confirmDate: 'June 22, 2026',
      heading: 'Order <em>Confirmed</em>',
      body: 'Your procurement order has been confirmed and is being processed by our supply chain team. We maintain rigorous quality assurance throughout sourcing, inspection, and delivery.',
      items: 'Item 1 — Confirmed\nItem 2 — Confirmed\nAll items subject to quality inspection upon delivery',
      estimatedDelivery: 'July 15, 2026',
      notes: 'Delivery will be coordinated with the site manager. Kindly ensure access is available on the scheduled date.',
    },
    html: '',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // CLIENT RELATIONS
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'consultation-booking',
    title: 'Consultation Booking',
    category: 'Client Relations',
    fieldGroups: [
      { name: 'Booking', fields: [
        { key: 'clientName', label: 'Client Name', type: 'text', placeholder: 'e.g. Mrs. Abena Osei' },
        { key: 'serviceType', label: 'Service Type', type: 'text', placeholder: 'e.g. Brand Strategy Consultation' },
        { key: 'date', label: 'Date & Time', type: 'text', placeholder: 'e.g. June 25, 2026 at 10:00 AM' },
      ]},
      { name: 'Message', fields: [
        { key: 'heading', label: 'Heading', type: 'text', placeholder: 'e.g. Your Consultation Is Confirmed' },
        { key: 'body', label: 'Message', type: 'textarea', placeholder: 'Details about the consultation...' },
      ]},
      { name: 'Location', fields: [
        { key: 'location', label: 'Location / Meeting Link', type: 'textarea', placeholder: 'Office address or virtual meeting link...' },
      ]},
    ],
    values: {
      clientName: 'Valued Client',
      serviceType: 'Free Advertising Consultation',
      date: 'Date & Time TBD',
      heading: 'Your Consultation Is <em>Confirmed</em>',
      body: 'Thank you for booking a consultation with SMIC360. Our team will assess your business needs and present recommendations with an implementation plan — at no obligation.',
      location: 'SMIC360 Limited\n1st Floor, Verostina House, Opp. DSTV Office\nCommunity 18, Off Spintex Road, Accra\n\nOr via Google Meet — link will be sent 24 hours before the session.',
    },
    html: '',
  },

  {
    id: 'project-update',
    title: 'Project Milestone Update',
    category: 'Client Relations',
    fieldGroups: [
      { name: 'Project', fields: [
        { key: 'projectName', label: 'Project Name', type: 'text', placeholder: 'e.g. Sigma Brand Launch' },
        { key: 'clientName', label: 'Client Name', type: 'text', placeholder: 'e.g. Platinum Impex' },
        { key: 'milestone', label: 'Milestone', type: 'text', placeholder: 'e.g. Phase 2 — Campaign Execution' },
      ]},
      { name: 'Update', fields: [
        { key: 'heading', label: 'Heading', type: 'text', placeholder: 'e.g. Your Project Update' },
        { key: 'body', label: 'Progress Update', type: 'textarea', placeholder: 'Describe current progress...' },
        { key: 'completedTasks', label: 'Completed Tasks', type: 'textarea', placeholder: 'List completed items...' },
        { key: 'nextSteps', label: 'Next Steps', type: 'textarea', placeholder: 'Upcoming tasks...' },
      ]},
      { name: 'Timeline', fields: [
        { key: 'nextMilestone', label: 'Next Milestone Date', type: 'text', placeholder: 'e.g. July 15, 2026' },
        { key: 'cta', label: 'Button Text', type: 'text', placeholder: 'e.g. View Full Report' },
        { key: 'ctaUrl', label: 'Button Link', type: 'text', placeholder: 'https://...' },
      ]},
    ],
    values: {
      projectName: 'Project Name',
      clientName: 'Client Name',
      milestone: 'Current Milestone',
      heading: 'Your <em>Project Update</em>',
      body: 'We are pleased to share the latest progress on your project. Our team continues to execute with precision and keep all stakeholders informed at every stage.',
      completedTasks: 'Brand strategy document approved\nCreative concepts delivered\nMedia plan finalised',
      nextSteps: 'Campaign execution launch\nPerformance monitoring & weekly reports\nMonth-end review meeting',
      nextMilestone: 'July 15, 2026',
      cta: 'View Full Report',
      ctaUrl: '#',
    },
    html: '',
  },

  {
    id: 'testimonial-request',
    title: 'Testimonial Request',
    category: 'Client Relations',
    fieldGroups: [
      { name: 'Client', fields: [
        { key: 'clientName', label: 'Client Name', type: 'text', placeholder: 'e.g. Mr. Suleiman Habuba' },
        { key: 'projectName', label: 'Completed Project', type: 'text', placeholder: 'e.g. Fox Cooling MEP Rebrand' },
      ]},
      { name: 'Message', fields: [
        { key: 'heading', label: 'Heading', type: 'text', placeholder: 'e.g. Share Your Experience' },
        { key: 'body', label: 'Message', type: 'textarea', placeholder: 'Request message...' },
      ]},
      { name: 'Call to Action', fields: [
        { key: 'cta', label: 'Button Text', type: 'text', placeholder: 'e.g. Leave a Google Review' },
        { key: 'ctaUrl', label: 'Button Link', type: 'text', placeholder: 'https://...' },
      ]},
    ],
    values: {
      clientName: 'Valued Client',
      projectName: 'Your Recent Project',
      heading: 'Your Opinion <em>Matters</em>',
      body: 'We hope you are delighted with the results of your recent project with SMIC360. Your feedback helps us continue delivering excellence and helps other businesses discover the SMIC360 difference.',
      cta: 'Leave a Google Review',
      ctaUrl: 'https://www.google.com/search?q=SMIC360+LIMITED',
    },
    html: '',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // INTERNAL & EVENTS
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'event-invitation',
    title: 'Event Invitation',
    category: 'Events',
    fieldGroups: [
      { name: 'Event', fields: [
        { key: 'eventName', label: 'Event Name', type: 'text', placeholder: 'e.g. Phoenix Enclave Phase II Launch' },
        { key: 'date', label: 'Date & Time', type: 'text', placeholder: 'e.g. July 12, 2026 at 6:00 PM' },
        { key: 'venue', label: 'Venue', type: 'text', placeholder: 'e.g. The Phoenix Enclave, Spintex Road' },
      ]},
      { name: 'Message', fields: [
        { key: 'heading', label: 'Heading', type: 'text', placeholder: 'e.g. You Are Invited' },
        { key: 'body', label: 'Invitation Text', type: 'textarea', placeholder: 'Describe the event...' },
      ]},
      { name: 'RSVP', fields: [
        { key: 'cta', label: 'RSVP Button', type: 'text', placeholder: 'e.g. Confirm Attendance' },
        { key: 'ctaUrl', label: 'RSVP Link', type: 'text', placeholder: 'https://...' },
        { key: 'rsvpDeadline', label: 'RSVP Deadline', type: 'text', placeholder: 'e.g. July 8, 2026' },
      ]},
    ],
    values: {
      eventName: 'Phoenix Enclave Phase II Launch',
      date: 'July 12, 2026 at 6:00 PM',
      venue: 'The Phoenix Enclave, Spintex Road, Accra',
      heading: 'You Are <em>Invited</em>',
      body: 'Join us for the exclusive launch of Phase II of The Phoenix Enclave — SMIC360\'s flagship gated community development. Experience modern living redefined with premium architecture and strategic location.',
      cta: 'Confirm Attendance',
      ctaUrl: '#',
      rsvpDeadline: 'July 8, 2026',
    },
    html: '',
  },

  {
    id: 'system-alert',
    title: 'System / Service Alert',
    category: 'Internal',
    fieldGroups: [
      { name: 'Alert', fields: [
        { key: 'severity', label: 'Severity Level', type: 'text', placeholder: 'e.g. Info / Warning / Critical' },
        { key: 'heading', label: 'Heading', type: 'text', placeholder: 'e.g. Scheduled Maintenance Notice' },
        { key: 'body', label: 'Description', type: 'textarea', placeholder: 'Describe the alert...' },
      ]},
      { name: 'Timing', fields: [
        { key: 'startTime', label: 'Start Time', type: 'text', placeholder: 'e.g. June 25, 2026 — 02:00 UTC' },
        { key: 'endTime', label: 'End Time', type: 'text', placeholder: 'e.g. June 25, 2026 — 06:00 UTC' },
        { key: 'impact', label: 'Impact', type: 'textarea', placeholder: 'What will be affected...' },
      ]},
    ],
    values: {
      severity: 'Info',
      heading: 'Scheduled <em>Maintenance</em> Notice',
      body: 'SMIC360 will undergo scheduled maintenance to upgrade our core infrastructure and improve service reliability. During this window, some services may be temporarily unavailable.',
      startTime: 'June 25, 2026 — 02:00 UTC',
      endTime: 'June 25, 2026 — 06:00 UTC',
      impact: 'Website, email services, and client portal may experience brief interruptions during the maintenance window.',
    },
    html: '',
  },

  {
    id: 'password-reset',
    title: 'Password Reset',
    category: 'Internal',
    fieldGroups: [
      { name: 'Security', fields: [
        { key: 'heading', label: 'Heading', type: 'text', placeholder: 'e.g. Security Verification' },
        { key: 'body', label: 'Message', type: 'textarea', placeholder: 'Security message...' },
        { key: 'cta', label: 'Button Text', type: 'text', placeholder: 'e.g. Reset Password' },
        { key: 'ctaUrl', label: 'Button Link', type: 'text', placeholder: 'https://...' },
      ]},
      { name: 'Note', fields: [
        { key: 'note', label: 'Security Note', type: 'textarea', placeholder: 'If you did not request this...' },
      ]},
    ],
    values: {
      heading: 'Security <em>Verification</em>',
      body: 'A request has been made to reset your SMIC360 account password. If this was you, please click the button below to proceed.',
      cta: 'Reset Password',
      ctaUrl: '#',
      note: 'If you did not request a password reset, please ignore this email or contact our support team immediately at christie@smic360.com',
    },
    html: '',
  },

  {
    id: 'company-profile-full',
    title: 'Company Profile — Premium',
    category: 'General',
    fieldGroups: [
      { name: 'Headline', fields: [
        { key: 'headline', label: 'Gold Band Headline', type: 'text', placeholder: 'e.g. Ghana\'s Most Trusted 360° Brand Agency' },
      ]},
      { name: 'Who We Are', fields: [
        { key: 'whoHeading', label: 'Section Heading', type: 'text', placeholder: 'e.g. Your Brand\'s Growth Partner' },
        { key: 'whoBody1', label: 'History Paragraph', type: 'textarea', placeholder: 'Company history...' },
        { key: 'whoBody2', label: 'Values Paragraph', type: 'textarea', placeholder: 'Company values...' },
      ]},
      { name: 'Vision & Mission', fields: [
        { key: 'vision', label: 'Vision', type: 'textarea', placeholder: 'Company vision...' },
        { key: 'mission', label: 'Mission', type: 'textarea', placeholder: 'Company mission...' },
      ]},
      { name: 'Call to Action', fields: [
        { key: 'ctaHeading', label: 'CTA Heading', type: 'text', placeholder: 'e.g. Ready to Elevate Your Brand?' },
        { key: 'ctaSubtext', label: 'CTA Subtext', type: 'text', placeholder: 'e.g. Let\'s create something unforgettable.' },
      ]},
    ],
    values: {
      headline: "Ghana\u2019s Most Trusted 360\u00b0 Brand Agency \u2014 Delivering Real Results Since 2006",
      whoHeading: "Your Brand\u2019s Growth Partner",
      whoBody1: "Formerly Meshan-Ad Consult, SMIC360 was registered in 2006 and began formal operations in April 2009 \u2014 growing from a sole proprietorship into a fully incorporated Limited Liability Company in 2011.",
      whoBody2: "We are built on the passion to offer efficient, sustainable solutions \u2014 treating every client, staff member and supplier like family.",
      vision: "To become the Preferred Advertising Agency in Ghana and Beyond.",
      mission: "To provide quality, effective Advertising, Media and PR while investing in our people and using up-to-date technology.",
      ctaHeading: "Ready to Elevate Your Brand?",
      ctaSubtext: "Let\u2019s create something your audience will never forget.",
    },
    html: '',
  },
];

// ─── IMAGE URLs ──────────────────────────────────────────────────────────────

const LOGO_CLOUD = "https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg";
const HERO_IMG = "https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777865846/WhatsApp_Image_2026-05-03_at_7.41.12_PM_3_udwvxo.jpg";
const TEAM_IMG = "https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778495883/sa_xpfeca.jpg";
const RE_IMG = "https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777196963/1_j6fe4u.jpg";
const PROC_IMG = "https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777872031/PROCURE_cmjr84.jpg";
const BRANDS_IMG = "https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778496968/xcz_o35zcw.jpg";
const CTA_BG = "https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778495883/sd_akkqko.jpg";

// ─── GENERATE HTML ───────────────────────────────────────────────────────────

function rChristmas2026(v: Record<string, string>, mode: 'platform' | 'gmail'): string {
  const isGmail = mode === 'gmail';
  const archiveHref = isGmail ? XMAS_HOSTED_PAGE : '*|ARCHIVE|*';
  const prefsHref = isGmail ? 'mailto:info@smic360.com?subject=Update%20my%20email%20preferences' : '*|UPDATE_PROFILE|*';
  const unsubHref = isGmail ? 'mailto:info@smic360.com?subject=Unsubscribe' : '*|UNSUB|*';
  const reason = isGmail
    ? 'You are receiving this email because you are a valued client, partner or contact of SMIC360. To stop receiving these emails, reply with "Unsubscribe" or use the link below.'
    : 'You are receiving this email because you are a valued client, partner or contact of SMIC360.';
  const offer = v.offer || '20% OFF';

  // The Gmail-ready variant sits on the festive portrait-pattern backdrop (tiled around the
  // 600px newsletter) so it is immediately distinguishable from the email-platform variant.
  const stageBg = isGmail
    ? `background-color:#FBF3E4; background-image:url('${XMAS_FESTIVE_BG}'); background-repeat:repeat; background-position:center top; background-size:560px auto;`
    : 'background-color:#F2F2F2;';
  const bodyStyle = `margin:0; padding:0; width:100%; ${stageBg} -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%;`;
  const canvasAttrs = isGmail ? ` bgcolor="#FBF3E4" background="${XMAS_FESTIVE_BG}"` : ' bgcolor="#F2F2F2"';
  const stageTd = isGmail
    ? ' class="stage" align="center" style="padding:34px 16px;"'
    : ' align="center" bgcolor="#F2F2F2" style="padding:0; background-color:#F2F2F2;"';

  return `<!DOCTYPE html>
<html lang="en" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no, url=no">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light">
<title>A Christmas Gift from SMIC360 | Enjoy ${offer}!</title>
<!--
  SMIC360 | Christmas 2026 Email Newsletter — ${isGmail ? 'GMAIL-READY / HOSTED COPY' : 'EMAIL PLATFORM COPY (Mailchimp merge tags)'}
  All artwork is served from public HTTPS URLs by the SMIC360 asset host, so the email
  previews completely inside the SMIC360 Vault.
-->
<!--[if mso]>
<noscript>
<xml>
<o:OfficeDocumentSettings>
<o:AllowPNG/>
<o:PixelsPerInch>96</o:PixelsPerInch>
</o:OfficeDocumentSettings>
</xml>
</noscript>
<style>
  table, td, div, h1, p, a { font-family: Arial, Helvetica, sans-serif; }
  .mso-serif { font-family: Georgia, 'Times New Roman', serif !important; }
</style>
<![endif]-->
<style type="text/css">
  /* Client resets */
  html, body { margin: 0 !important; padding: 0 !important; width: 100% !important; }
  body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
  table, td { mso-table-lspace: 0pt !important; mso-table-rspace: 0pt !important; }
  table { border-spacing: 0 !important; border-collapse: collapse !important; }
  img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
  a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font-size: inherit !important; font-family: inherit !important; font-weight: inherit !important; line-height: inherit !important; }
  .ExternalClass { width: 100%; }
  .ExternalClass, .ExternalClass p, .ExternalClass span, .ExternalClass font, .ExternalClass td, .ExternalClass div { line-height: 100%; }
  /* Gmail/Apple link colours for the footer */
  u + #body a { color: inherit; text-decoration: none; font-size: inherit; font-family: inherit; font-weight: inherit; line-height: inherit; }

  /* Mobile layout */
  @media screen and (max-width: 620px) {
    .container { width: 100% !important; max-width: 100% !important; }
    .fluid { width: 100% !important; max-width: 100% !important; height: auto !important; }
    .px { padding-left: 22px !important; padding-right: 22px !important; }
    .h1 { font-size: 21px !important; line-height: 29px !important; letter-spacing: 1px !important; }
    .promo { font-size: 26px !important; line-height: 30px !important; letter-spacing: 2px !important; padding-left: 22px !important; padding-right: 22px !important; }
    .h2 { font-size: 19px !important; line-height: 28px !important; }
    .body-text { font-size: 16px !important; line-height: 26px !important; }
    .closing { font-size: 18px !important; line-height: 27px !important; }
    .logo { width: 205px !important; height: auto !important; }
    .social-icon { width: 30px !important; height: 30px !important; }
    .footer-text { font-size: 11px !important; line-height: 18px !important; }
    .contact-line { font-size: 13px !important; line-height: 22px !important; }
    .stage { padding: 20px 0 !important; }
  }
</style>
</head>
<body id="body" style="${bodyStyle}">

<!-- Preheader (hidden preview text) -->
<div style="display:none; font-size:1px; line-height:1px; max-height:0; max-width:0; opacity:0; overflow:hidden; mso-hide:all; color:#F2F2F2; font-family:Arial,sans-serif;">Celebrating our partnerships. Wishing you a Merry Christmas and a prosperous New Year.&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>

<!-- Email canvas -->
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"${canvasAttrs} style="${stageBg} width:100%; border-collapse:collapse;">
  <tr>
    <td${stageTd}>

      <!-- ============ NEWSLETTER CONTAINER (600px) ============ -->
      <table role="presentation" class="container" width="600" border="0" cellpadding="0" cellspacing="0" align="center" style="width:600px; max-width:600px; background-color:#FFFFFF; border-collapse:collapse;">

        <!-- ====================================================== -->
        <!-- 1. CHRISTMAS HERO                                      -->
        <!-- ====================================================== -->
        <tr>
          <td bgcolor="#08A9DF" align="center" style="background-color:#08A9DF; padding:0;">

            <!-- View in browser -->
            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
              <tr>
                <td align="center" style="padding:16px 20px 8px 20px; font-family:Arial,Helvetica,sans-serif; font-size:11px; line-height:16px; mso-line-height-rule:exactly; letter-spacing:0.6px; color:#FFFFFF;">
                  <a href="${archiveHref}" target="_blank" style="color:#FFFFFF; text-decoration:underline; font-family:Arial,Helvetica,sans-serif; font-size:11px; letter-spacing:0.6px;">View this email in your browser</a>
                </td>
              </tr>
            </table>

            <!-- Animated hero artwork: hanging glass ornament, falling snow, glowing lights -->
            <img class="fluid" src="${XMAS_ASSET}christmas-animation.gif" width="600" height="680" alt="Glass Christmas ornament with the SMIC360 logo and a golden ${offer} ribbon, hanging from an evergreen branch with warm glowing lights, falling snow and a city skyline" style="display:block; width:100%; max-width:600px; height:auto; border:0; margin:0 auto; background-color:#08A9DF; font-family:Arial,Helvetica,sans-serif; font-size:15px; line-height:22px; color:#FFFFFF;">

            <!-- Headline block -->
            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
              <tr>
                <td class="px" align="center" style="padding:26px 42px 0 42px;">
                  <h1 class="h1" style="margin:0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:27px; line-height:35px; mso-line-height-rule:exactly; font-weight:bold; letter-spacing:1.6px; color:#FFFFFF; text-transform:uppercase;">
                    ${v.headline || ''}
                  </h1>
                </td>
              </tr>
              <tr>
                <td align="center" style="padding:20px 20px 0 20px;">
                  <!-- Promotional plate -->
                  <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="border-collapse:collapse;">
                    <tr>
                      <td class="promo" bgcolor="#E8BD62" align="center" style="background-color:#E8BD62; border-top:2px solid #FBE9BE; border-left:2px solid #FBE9BE; border-right:2px solid #B98A3A; border-bottom:2px solid #B98A3A; padding:9px 28px 10px 28px; font-family:Arial,Helvetica,sans-serif; font-size:31px; line-height:32px; mso-line-height-rule:exactly; font-weight:bold; letter-spacing:3px; color:#092D4B; white-space:nowrap;">
                        ${offer}
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td class="px" align="center" style="padding:24px 42px 6px 42px;">
                  <p class="h2 mso-serif" style="margin:0; padding:0; font-family:Georgia,'Times New Roman',serif; font-size:23px; line-height:32px; mso-line-height-rule:exactly; font-style:italic; font-weight:bold; color:#FFFFFF;">
                    ${v.tagline || ''}
                  </p>
                </td>
              </tr>
              <tr>
                <td align="center" style="padding:18px 0 0 0; font-size:1px; line-height:1px;">
                  <img class="fluid" src="${XMAS_ASSET}snowflake-divider.png" width="600" height="112" alt="" role="presentation" style="display:block; width:100%; max-width:600px; height:auto; border:0; margin:0 auto;">
                </td>
              </tr>
            </table>

          </td>
        </tr>

        <!-- ====================================================== -->
        <!-- 2. CHRISTMAS MESSAGE                                   -->
        <!-- ====================================================== -->
        <tr>
          <td bgcolor="#FFFFFF" class="px" align="center" style="background-color:#FFFFFF; padding:30px 58px 34px 58px;">

            <!-- Small winter ornament accent -->
            <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="border-collapse:collapse;">
              <tr>
                <td align="center" style="padding:0 0 16px 0;">
                  <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="border-collapse:collapse;">
                    <tr>
                      <td width="46" height="1" bgcolor="#D9E6EE" style="width:46px; height:1px; background-color:#D9E6EE; font-size:1px; line-height:1px;">&nbsp;</td>
                      <td width="10" style="width:10px; font-size:1px; line-height:1px;">&nbsp;</td>
                      <td style="font-family:Arial,Helvetica,sans-serif; font-size:20px; line-height:20px; mso-line-height-rule:exactly; color:#D9A84A;">&bull;</td>
                      <td width="10" style="width:10px; font-size:1px; line-height:1px;">&nbsp;</td>
                      <td width="46" height="1" bgcolor="#D9E6EE" style="width:46px; height:1px; background-color:#D9E6EE; font-size:1px; line-height:1px;">&nbsp;</td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>

            <p style="margin:0 0 16px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:15px; line-height:24px; mso-line-height-rule:exactly; font-weight:bold; letter-spacing:0.5px; color:#092D4B;">
              ${v.greeting || ''}
            </p>

            <p class="body-text mso-serif" style="margin:0 0 16px 0; padding:0; font-family:Georgia,'Times New Roman',serif; font-size:17px; line-height:29px; mso-line-height-rule:exactly; color:#292929;">
              ${v.body1 || ''}
            </p>

            <p class="body-text mso-serif" style="margin:0 0 24px 0; padding:0; font-family:Georgia,'Times New Roman',serif; font-size:17px; line-height:29px; mso-line-height-rule:exactly; color:#292929;">
              ${v.body2 || ''}
            </p>

            <p class="closing mso-serif" style="margin:0; padding:0; font-family:Georgia,'Times New Roman',serif; font-size:21px; line-height:31px; mso-line-height-rule:exactly; font-weight:bold; font-style:italic; color:#E92342;">
              ${v.closing || ''}
            </p>

          </td>
        </tr>

        <!-- ====================================================== -->
        <!-- 3. FOOTER                                              -->
        <!-- ====================================================== -->
        <tr>
          <td bgcolor="#092D4B" align="center" style="background-color:#092D4B; padding:0;">

            <!-- Snowflake divider on navy -->
            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
              <tr>
                <td align="center" style="padding:0; font-size:1px; line-height:1px;">
                  <img class="fluid" src="${XMAS_ASSET}snowflake-divider.png" width="600" height="112" alt="" role="presentation" style="display:block; width:100%; max-width:600px; height:auto; border:0; margin:0 auto;">
                </td>
              </tr>
            </table>

            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" class="px" style="border-collapse:collapse;">
              <tr>
                <td class="px" align="center" style="padding:2px 44px 0 44px;">

                  <p style="margin:0 0 14px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:11px; line-height:16px; mso-line-height-rule:exactly; letter-spacing:2.4px; color:#E8BD62; text-transform:uppercase;">
                    From all of us at
                  </p>

                  <!-- Official SMIC360 logo -->
                  <a href="https://smic360.com/" target="_blank" style="text-decoration:none; border:0;">
                    <img class="logo" src="${XMAS_ASSET}smic360-logo.png" width="252" height="74" alt="SMIC360 Limited" style="display:block; width:252px; max-width:100%; height:auto; margin:0 auto; border:0; font-family:Arial,Helvetica,sans-serif; font-size:20px; font-weight:bold; color:#FFFFFF; letter-spacing:2px;">
                  </a>

                  <p class="mso-serif" style="margin:16px 0 0 0; padding:0; font-family:Georgia,'Times New Roman',serif; font-size:16px; line-height:24px; mso-line-height-rule:exactly; font-style:italic; color:#FFFFFF;">
                    Building Foundations. Branding Futures.
                  </p>

                </td>
              </tr>

              <!-- thin divider -->
              <tr>
                <td align="center" style="padding:24px 60px 0 60px;">
                  <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                    <tr>
                      <td height="1" bgcolor="#2A5576" style="height:1px; background-color:#2A5576; font-size:1px; line-height:1px; mso-line-height-rule:exactly;">&nbsp;</td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Services -->
              <tr>
                <td class="px" align="center" style="padding:22px 44px 0 44px;">
                  <p style="margin:0 0 8px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:11px; line-height:16px; mso-line-height-rule:exactly; letter-spacing:2px; font-weight:bold; color:#E8BD62; text-transform:uppercase;">
                    Our Services
                  </p>
                  <p class="contact-line" style="margin:0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:14px; line-height:24px; mso-line-height-rule:exactly; color:#FFFFFF;">
                    Advertising &amp; Marketing&nbsp;&nbsp;<span style="color:#E8BD62;">&bull;</span>&nbsp;&nbsp;Real Estate&nbsp;&nbsp;<span style="color:#E8BD62;">&bull;</span>&nbsp;&nbsp;Procurement &amp; Supply
                  </p>
                </td>
              </tr>

              <!-- Contact -->
              <tr>
                <td class="px" align="center" style="padding:20px 44px 0 44px;">
                  <p style="margin:0 0 8px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:11px; line-height:16px; mso-line-height-rule:exactly; letter-spacing:2px; font-weight:bold; color:#E8BD62; text-transform:uppercase;">
                    Contact
                  </p>
                  <p class="contact-line" style="margin:0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:14px; line-height:24px; mso-line-height-rule:exactly; color:#FFFFFF;">
                    <a href="https://smic360.com/" target="_blank" style="color:#FFFFFF; text-decoration:underline;">smic360.com</a>
                    &nbsp;&nbsp;<span style="color:#E8BD62;">&bull;</span>&nbsp;&nbsp;
                    <a href="mailto:info@smic360.com" style="color:#FFFFFF; text-decoration:underline;">info@smic360.com</a>
                  </p>
                  <p class="contact-line" style="margin:0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:14px; line-height:24px; mso-line-height-rule:exactly; color:#FFFFFF;">
                    <a href="tel:+233203361155" style="color:#FFFFFF; text-decoration:underline;">+233 20 336 1155</a>
                    &nbsp;&nbsp;<span style="color:#E8BD62;">&bull;</span>&nbsp;&nbsp;
                    <a href="tel:+233302925478" style="color:#FFFFFF; text-decoration:underline;">+233 30 292 5478</a>
                  </p>
                  <p class="footer-text" style="margin:8px 0 0 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:12px; line-height:19px; mso-line-height-rule:exactly; color:#9FB9CE;">
                    1st Floor, Verostina House, Opp. DSTV Office,<br>Community 18, Off Spintex Road, Accra, Ghana
                  </p>
                </td>
              </tr>

              <!-- Social media icons -->
              <tr>
                <td align="center" style="padding:24px 20px 0 20px;">
                  <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="border-collapse:collapse;">
                    <tr>
                      <td align="center" valign="middle" style="padding:0 7px;">
                        <a href="https://web.facebook.com/smic360limited" target="_blank" title="SMIC360 on Facebook">
                          <img class="social-icon" src="${XMAS_ASSET}social-facebook.png" width="34" height="34" alt="Facebook" style="display:block; width:34px; height:34px; border:0;">
                        </a>
                      </td>
                      <td align="center" valign="middle" style="padding:0 7px;">
                        <a href="https://www.instagram.com/explore/locations/1015916517/smic360-limited/" target="_blank" title="SMIC360 on Instagram">
                          <img class="social-icon" src="${XMAS_ASSET}social-instagram.png" width="34" height="34" alt="Instagram" style="display:block; width:34px; height:34px; border:0;">
                        </a>
                      </td>
                      <td align="center" valign="middle" style="padding:0 7px;">
                        <a href="https://www.linkedin.com/company/smic360-limited/" target="_blank" title="SMIC360 on LinkedIn">
                          <img class="social-icon" src="${XMAS_ASSET}social-linkedin.png" width="34" height="34" alt="LinkedIn" style="display:block; width:34px; height:34px; border:0;">
                        </a>
                      </td>
                      <td align="center" valign="middle" style="padding:0 7px;">
                        <a href="https://www.youtube.com/watch?v=56ZbiZGh0SM" target="_blank" title="SMIC360 on YouTube">
                          <img class="social-icon" src="${XMAS_ASSET}social-youtube.png" width="34" height="34" alt="YouTube" style="display:block; width:34px; height:34px; border:0;">
                        </a>
                      </td>
                      <td align="center" valign="middle" style="padding:0 7px;">
                        <a href="https://www.tiktok.com/@smic360" target="_blank" title="SMIC360 on TikTok">
                          <img class="social-icon" src="${XMAS_ASSET}social-tiktok.png" width="34" height="34" alt="TikTok" style="display:block; width:34px; height:34px; border:0;">
                        </a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- thin divider -->
              <tr>
                <td align="center" style="padding:26px 60px 0 60px;">
                  <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                    <tr>
                      <td height="1" bgcolor="#2A5576" style="height:1px; background-color:#2A5576; font-size:1px; line-height:1px; mso-line-height-rule:exactly;">&nbsp;</td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Copyright / preferences -->
              <tr>
                <td class="px" align="center" style="padding:20px 44px 32px 44px;">
                  <p style="margin:0 0 8px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:12px; line-height:19px; mso-line-height-rule:exactly; color:#DCE8F1;">
                    &copy; 2026 SMIC360. All rights reserved.
                  </p>
                  <p class="footer-text" style="margin:0 0 12px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:11px; line-height:18px; mso-line-height-rule:exactly; color:#9FB9CE;">
                    ${reason}
                  </p>
                  <p style="margin:0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:12px; line-height:19px; mso-line-height-rule:exactly; color:#DCE8F1;">
                    <a href="${prefsHref}" target="_blank" style="color:#FFFFFF; text-decoration:underline;">Update your preferences</a>
                    &nbsp;&nbsp;<span style="color:#E8BD62;">&bull;</span>&nbsp;&nbsp;
                    <a href="${unsubHref}" target="_blank" style="color:#FFFFFF; text-decoration:underline;">Unsubscribe</a>
                  </p>
                </td>
              </tr>

            </table>

          </td>
        </tr>

      </table>
      <!-- /NEWSLETTER CONTAINER -->

    </td>
  </tr>
</table>
<!-- /Email canvas -->

</body>
</html>`;
}

function rChristmasPortfolio2026(v: Record<string, string>): string {
  const roleTitle = v.roleTitle || 'Corporate Executive | Entrepreneur | Growth Strategist';
  const cta = v.cta || 'Explore My Portfolio';

  const stats = [
    { value: v.stat1Value || '20+', label: v.stat1Label || 'Years of Leadership' },
    { value: v.stat2Value || '6', label: v.stat2Label || 'Industries Served' },
    { value: v.stat3Value || 'GHS 31M', label: v.stat3Label || 'Cumulative Sales' },
  ];

  const cases = [
    {
      tag: 'Scale-Up',
      title: 'Salt Trading &amp; Distribution Business',
      desc: 'Built and scaled a high-volume salt trading and distribution business from startup to GHS 31 million cumulative sales.',
      stat: 'GHS 31M',
      statLabel: 'Cumulative Sales',
    },
    {
      tag: 'Turnaround',
      title: 'Osabusquare Turnaround',
      desc: 'Profitability restored within 12 months through strategic restructuring, operational reset and commercial repositioning.',
      stat: '12 Mo',
      statLabel: 'To Profitability',
    },
    {
      tag: 'Development',
      title: 'Phoenix Enclave Development',
      desc: 'Led planning, delivery and commercial launch for a premium mixed-use development positioned for long-term value creation.',
      stat: 'Premium',
      statLabel: 'Long-Term Value',
    },
  ];

  const statCols = stats.map(s => `
              <td width="33%" valign="top" style="width:33.33%; padding:0 4px;">
                <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; background-color:#FFFFFF; border-top:2px solid #C8A14A;">
                  <tr>
                    <td align="center" bgcolor="#FFFFFF" style="padding:15px 6px 13px 6px; background-color:#FFFFFF;">
                      <div class="stat-value" style="font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif; font-size:28px; line-height:30px; mso-line-height-rule:exactly; font-weight:700; color:#0B1F3A;">${s.value}</div>
                      <div class="stat-label" style="padding-top:4px; font-family:Arial,Helvetica,sans-serif; font-size:8px; line-height:13px; mso-line-height-rule:exactly; letter-spacing:1.4px; text-transform:uppercase; font-weight:700; color:#7B6A45;">${s.label}</div>
                    </td>
                  </tr>
                </table>
              </td>`).join('');

  const caseRows = cases.map(c => `
              <tr>
                <td style="padding:0 0 12px 0;">
                  <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; background-color:#FFFFFF; border:1px solid #E6DCC8;">
                    <tr>
                      <td class="stack" valign="middle" style="padding:20px 20px 20px 22px;">
                        <p style="margin:0 0 6px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:9px; line-height:13px; mso-line-height-rule:exactly; letter-spacing:2.2px; text-transform:uppercase; font-weight:700; color:#9A7A31;">${c.tag}</p>
                        <p class="mso-serif" style="margin:0 0 7px 0; padding:0; font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif; font-size:22px; line-height:27px; mso-line-height-rule:exactly; font-weight:600; color:#0B1F3A;">${c.title}</p>
                        <p style="margin:0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:13px; line-height:21px; mso-line-height-rule:exactly; color:#4A5360;">${c.desc}</p>
                      </td>
                      <td class="stack case-stat-cell" width="132" valign="middle" style="width:132px; padding:14px 16px 14px 0;">
                        <table class="case-stat-table" role="presentation" width="116" border="0" cellpadding="0" cellspacing="0" align="center" style="width:116px; border-collapse:collapse; background-color:#0B1F3A;">
                          <tr>
                            <td align="center" bgcolor="#0B1F3A" style="padding:15px 6px 14px 6px; background-color:#0B1F3A; font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif; font-size:24px; line-height:26px; mso-line-height-rule:exactly; font-weight:700; color:#E0C27E;">
                              ${c.stat}
                              <div style="padding-top:4px; font-family:Arial,Helvetica,sans-serif; font-size:8px; line-height:12px; mso-line-height-rule:exactly; letter-spacing:1.2px; text-transform:uppercase; font-weight:700; color:#FFFFFF;">${c.statLabel}</div>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no, url=no">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light">
<title>A Christmas Message from Christiana Akua Feyie Yeboaa Okyere</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<!--
  Christiana Akua Feyie Yeboaa Okyere — Executive Portfolio | Christmas 2026
  A festive companion to the SMIC360 Christmas message, styled in the portfolio's
  navy (#0B1F3A) and gold (#C8A14A) identity. All images are public HTTPS URLs.
-->
<style type="text/css">
  html, body { margin:0 !important; padding:0 !important; width:100% !important; }
  body, table, td, a { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
  table, td { mso-table-lspace:0pt !important; mso-table-rspace:0pt !important; }
  table { border-spacing:0 !important; border-collapse:collapse !important; }
  img { -ms-interpolation-mode:bicubic; border:0; height:auto; line-height:100%; outline:none; text-decoration:none; }
  a[x-apple-data-detectors] { color:inherit !important; text-decoration:none !important; font-size:inherit !important; font-family:inherit !important; font-weight:inherit !important; line-height:inherit !important; }
  .ExternalClass { width:100%; }
  .ExternalClass, .ExternalClass p, .ExternalClass span, .ExternalClass font, .ExternalClass td, .ExternalClass div { line-height:100%; }
  u + #body a { color:inherit; text-decoration:none; font-size:inherit; font-family:inherit; font-weight:inherit; line-height:inherit; }

  @media screen and (max-width: 620px) {
    .container { width:100% !important; max-width:100% !important; }
    .fluid { width:100% !important; max-width:100% !important; height:auto !important; }
    .stage-pad { padding:16px 8px !important; }
    .px { padding-left:24px !important; padding-right:24px !important; }
    .px-wide { padding-left:28px !important; padding-right:28px !important; }
    .h1 { font-size:27px !important; line-height:34px !important; }
    .h2 { font-size:26px !important; line-height:32px !important; }
    .body-text { font-size:16px !important; line-height:27px !important; }
    .closing { font-size:23px !important; line-height:30px !important; }
    .stack { display:block !important; width:100% !important; max-width:100% !important; padding-left:0 !important; padding-right:0 !important; padding-bottom:14px !important; }
    .portrait-cell { display:block !important; width:100% !important; text-align:center !important; padding-right:0 !important; padding-bottom:18px !important; }
    .portrait-img { margin:0 auto !important; }
    .credentials-edu { border-left:0 !important; padding-left:0 !important; padding-top:18px !important; border-top:1px solid #E6DCC8 !important; }
    .case-stat-cell { padding-top:0 !important; }
    .case-stat-table { width:100% !important; }
    .stat-value { font-size:24px !important; line-height:26px !important; }
    .stat-label { font-size:8px !important; letter-spacing:1px !important; }
    .footer-links { font-size:11px !important; line-height:21px !important; }
  }
</style>
</head>
<body id="body" style="margin:0; padding:0; width:100%; background-color:#08172B; -webkit-font-smoothing:antialiased;">

<!-- Preheader (hidden preview text) -->
<div style="display:none; font-size:1px; line-height:1px; max-height:0; max-width:0; opacity:0; overflow:hidden; mso-hide:all; color:#08172B; font-family:Arial,Helvetica,sans-serif;">Season’s Greetings from Christiana Akua Feyie Yeboaa Okyere — celebrating a year of purpose, partnership and growth.&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>

<!-- Email canvas -->
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="#08172B" style="width:100%; border-collapse:collapse; background-color:#08172B;">
  <tr>
    <td class="stage-pad" align="center" style="padding:28px 12px; background-color:#08172B;">

      <!-- ============ NEWSLETTER CONTAINER (600px) ============ -->
      <table role="presentation" class="container" width="600" border="0" cellpadding="0" cellspacing="0" align="center" style="width:600px; max-width:600px; background-color:#FFFFFF; border-collapse:collapse;">

        <!-- ====================================================== -->
        <!-- 1. FESTIVE MASTHEAD + HERO                             -->
        <!-- ====================================================== -->
        <tr>
          <td bgcolor="#C8A14A" class="px" align="center" style="background-color:#C8A14A; padding:11px 24px; font-family:Arial,Helvetica,sans-serif; font-size:10px; line-height:15px; mso-line-height-rule:exactly; letter-spacing:2.6px; text-transform:uppercase; font-weight:700; color:#0B1F3A;">
            Christmas 2026 &nbsp;&bull;&nbsp; Season’s Greetings
          </td>
        </tr>

        <tr>
          <td bgcolor="#0B1F3A" style="background-color:#0B1F3A; padding:0;">
            <a href="${PORTFOLIO_URL}" target="_blank" style="display:block; text-decoration:none; border:0;">
              <img class="fluid" src="${PORTFOLIO_HERO_IMG}" width="600" height="234" alt="Christiana Akua Feyie Yeboaa Okyere — Corporate Executive, Entrepreneur and Growth Strategist" style="display:block; width:100%; max-width:600px; height:auto; border:0; margin:0 auto; font-family:Georgia,'Times New Roman',serif; font-size:18px; color:#FFFFFF;">
            </a>
          </td>
        </tr>

        <tr>
          <td bgcolor="#0B1F3A" class="px" align="center" style="background-color:#0B1F3A; padding:34px 52px 30px 52px;">
            <p style="margin:0 0 12px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:10px; line-height:15px; mso-line-height-rule:exactly; letter-spacing:3px; text-transform:uppercase; font-weight:700; color:#D8B56A;">
              A Christmas Message
            </p>
            <h1 class="h1 mso-serif" style="margin:0 0 14px 0; padding:0; font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif; font-size:34px; line-height:40px; mso-line-height-rule:exactly; font-weight:600; letter-spacing:0.4px; color:#FFFFFF;">
              ${v.headline || ''}
            </h1>
            <p class="mso-serif" style="margin:0; padding:0; font-family:Georgia,'Times New Roman',serif; font-size:17px; line-height:25px; mso-line-height-rule:exactly; font-style:italic; color:#E0C27E;">
              ${v.tagline || ''}
            </p>

            <!-- Gold star ornament -->
            <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="border-collapse:collapse; margin:22px auto 0 auto;">
              <tr>
                <td width="48" height="1" bgcolor="#6F5B2C" style="width:48px; height:1px; background-color:#6F5B2C; font-size:1px; line-height:1px;">&nbsp;</td>
                <td width="14" style="width:14px; font-size:1px; line-height:1px;">&nbsp;</td>
                <td align="center" style="font-family:Georgia,'Times New Roman',serif; font-size:14px; line-height:14px; mso-line-height-rule:exactly; color:#D8B56A;">&#10022;</td>
                <td width="14" style="width:14px; font-size:1px; line-height:1px;">&nbsp;</td>
                <td width="48" height="1" bgcolor="#6F5B2C" style="width:48px; height:1px; background-color:#6F5B2C; font-size:1px; line-height:1px;">&nbsp;</td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Snowflake divider (same artwork family as the SMIC360 Christmas campaign) -->
        <tr>
          <td bgcolor="#0B1F3A" align="center" style="background-color:#0B1F3A; padding:0; font-size:1px; line-height:1px;">
            <img class="fluid" src="${XMAS_ASSET}snowflake-divider.png" width="600" height="112" alt="" role="presentation" style="display:block; width:100%; max-width:600px; height:auto; border:0; margin:0 auto;">
          </td>
        </tr>

        <!-- ====================================================== -->
        <!-- 2. CHRISTMAS MESSAGE (same greeting as the campaign)   -->
        <!-- ====================================================== -->
        <tr>
          <td bgcolor="#FBF8F1" class="px" align="center" style="background-color:#FBF8F1; padding:40px 56px 40px 56px;">

            <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="border-collapse:collapse; margin:0 auto 20px auto;">
              <tr>
                <td width="44" height="1" bgcolor="#E2D2B0" style="width:44px; height:1px; background-color:#E2D2B0; font-size:1px; line-height:1px;">&nbsp;</td>
                <td width="12" style="width:12px; font-size:1px; line-height:1px;">&nbsp;</td>
                <td align="center" style="font-family:Georgia,'Times New Roman',serif; font-size:13px; line-height:13px; mso-line-height-rule:exactly; color:#C8A14A;">&#10022;</td>
                <td width="12" style="width:12px; font-size:1px; line-height:1px;">&nbsp;</td>
                <td width="44" height="1" bgcolor="#E2D2B0" style="width:44px; height:1px; background-color:#E2D2B0; font-size:1px; line-height:1px;">&nbsp;</td>
              </tr>
            </table>

            <p style="margin:0 0 18px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:15px; line-height:24px; mso-line-height-rule:exactly; font-weight:700; letter-spacing:0.3px; color:#0B1F3A; text-align:left;">
              ${v.greeting || ''}
            </p>

            <p class="body-text mso-serif" style="margin:0 0 16px 0; padding:0; font-family:Georgia,'Times New Roman',serif; font-size:17px; line-height:29px; mso-line-height-rule:exactly; color:#2F3742; text-align:left;">
              ${v.body1 || ''}
            </p>

            <p class="body-text mso-serif" style="margin:0 0 26px 0; padding:0; font-family:Georgia,'Times New Roman',serif; font-size:17px; line-height:29px; mso-line-height-rule:exactly; color:#2F3742; text-align:left;">
              ${v.body2 || ''}
            </p>

            <p class="closing mso-serif" style="margin:0 0 28px 0; padding:0; font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif; font-size:26px; line-height:32px; mso-line-height-rule:exactly; font-weight:600; font-style:italic; color:#0B1F3A; text-align:center;">
              ${v.closing || ''}
            </p>

            <!-- Signature -->
            <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="border-collapse:collapse; margin:0 auto;">
              <tr>
                <td align="center" style="padding:0 0 5px 0; font-family:Georgia,'Times New Roman',serif; font-size:16px; line-height:22px; mso-line-height-rule:exactly; font-style:italic; color:#6B5A36;">
                  With warmest wishes,
                </td>
              </tr>
              <tr>
                <td align="center" style="padding:0; font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif; font-size:23px; line-height:28px; mso-line-height-rule:exactly; font-weight:600; color:#0B1F3A;">
                  Christiana Akua Feyie Yeboaa Okyere
                </td>
              </tr>
              <tr>
                <td align="center" style="padding:5px 0 0 0; font-family:Arial,Helvetica,sans-serif; font-size:10px; line-height:16px; mso-line-height-rule:exactly; letter-spacing:1.5px; text-transform:uppercase; font-weight:600; color:#9A7A31;">
                  ${roleTitle}
                </td>
              </tr>
            </table>

          </td>
        </tr>

        <!-- ====================================================== -->
        <!-- 3. PORTFOLIO SPOTLIGHT                                 -->
        <!-- ====================================================== -->
        <tr>
          <td bgcolor="#F5F6F7" class="px" align="center" style="background-color:#F5F6F7; padding:42px 48px 40px 48px;">
            <p style="margin:0 0 10px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:10px; line-height:15px; mso-line-height-rule:exactly; letter-spacing:3px; text-transform:uppercase; font-weight:700; color:#9A7A31; text-align:center;">
              Portfolio Spotlight
            </p>
            <h2 class="h2 mso-serif" style="margin:0 0 26px 0; padding:0; font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif; font-size:31px; line-height:37px; mso-line-height-rule:exactly; font-weight:600; color:#0B1F3A; text-align:center;">
              A Legacy of <em style="font-style:italic; color:#A98536;">Growth &amp; Transformation</em>
            </h2>

            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
              <tr>
                <td class="portrait-cell" width="190" valign="top" style="width:190px; padding:0 26px 0 0;">
                  <img class="portrait-img" src="${PORTFOLIO_PORTRAIT_IMG}" width="180" height="194" alt="Portrait of Christiana Akua Feyie Yeboaa Okyere" style="display:block; width:180px; max-width:100%; height:auto; border:1px solid #C8A14A; border-radius:8px; margin:0;">
                </td>
                <td class="stack" valign="top" style="padding:0;">
                  <p class="mso-serif" style="margin:0 0 10px 0; padding:0; font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif; font-size:23px; line-height:28px; mso-line-height-rule:exactly; font-weight:600; color:#0B1F3A;">
                    Executive. Entrepreneur.<br>Growth Strategist.
                  </p>
                  <p style="margin:0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:14px; line-height:23px; mso-line-height-rule:exactly; color:#4A5360;">
                    ${v.bio || ''}
                  </p>
                </td>
              </tr>
            </table>

            <!-- At-a-glance stats -->
            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; margin-top:26px;">
              <tr>
                ${statCols}
              </tr>
            </table>
          </td>
        </tr>

        <!-- ====================================================== -->
        <!-- 4. LEADERSHIP QUOTE                                    -->
        <!-- ====================================================== -->
        <tr>
          <td bgcolor="#0B1F3A" class="px" align="center" style="background-color:#0B1F3A; padding:42px 56px 38px 56px; border-top:1px solid #C8A14A; border-bottom:1px solid #C8A14A;">
            <p style="margin:0 0 6px 0; padding:0; font-family:Georgia,'Times New Roman',serif; font-size:56px; line-height:44px; mso-line-height-rule:exactly; color:#C8A14A;">&ldquo;</p>
            <p class="mso-serif" style="margin:0 0 20px 0; padding:0; font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif; font-size:25px; line-height:34px; mso-line-height-rule:exactly; font-style:italic; font-weight:500; color:#FFFFFF; text-align:center;">
              ${v.quote || ''}
            </p>
            <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="border-collapse:collapse; margin:0 auto;">
              <tr>
                <td width="42" height="1" bgcolor="#C8A14A" style="width:42px; height:1px; background-color:#C8A14A; font-size:1px; line-height:1px;">&nbsp;</td>
              </tr>
            </table>
            <p style="margin:16px 0 0 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:10px; line-height:15px; mso-line-height-rule:exactly; letter-spacing:2.4px; text-transform:uppercase; font-weight:700; color:#D8B56A; text-align:center;">
              Christiana Akua Feyie Yeboaa Okyere
            </p>
          </td>
        </tr>

        <!-- ====================================================== -->
        <!-- 5. TRANSFORMATION PROJECTS                             -->
        <!-- ====================================================== -->
        <tr>
          <td bgcolor="#FBF8F1" class="px" align="center" style="background-color:#FBF8F1; padding:42px 48px 36px 48px;">
            <p style="margin:0 0 10px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:10px; line-height:15px; mso-line-height-rule:exactly; letter-spacing:3px; text-transform:uppercase; font-weight:700; color:#9A7A31; text-align:center;">
              Selected Transformation Projects
            </p>
            <h2 class="h2 mso-serif" style="margin:0 0 24px 0; padding:0; font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif; font-size:31px; line-height:37px; mso-line-height-rule:exactly; font-weight:600; color:#0B1F3A; text-align:center;">
              Measurable Impact. <em style="font-style:italic; color:#A98536;">Sustainable Growth.</em>
            </h2>

            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
              ${caseRows}
            </table>
          </td>
        </tr>

        <!-- ====================================================== -->
        <!-- 6. EXPERTISE & EDUCATION                               -->
        <!-- ====================================================== -->
        <tr>
          <td bgcolor="#FFFFFF" class="px" align="center" style="background-color:#FFFFFF; padding:34px 48px 36px 48px;">
            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
              <tr>
                <td class="stack" width="54%" valign="top" style="width:54%; padding:0 22px 0 0;">
                  <p style="margin:0 0 10px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:10px; line-height:15px; mso-line-height-rule:exactly; letter-spacing:2.6px; text-transform:uppercase; font-weight:700; color:#9A7A31;">
                    Areas of Expertise
                  </p>
                  <p style="margin:0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:13px; line-height:23px; mso-line-height-rule:exactly; color:#4A5360;">
                    Business Transformation &nbsp;<span style="color:#C8A14A;">&bull;</span>&nbsp; Growth Strategy &nbsp;<span style="color:#C8A14A;">&bull;</span>&nbsp; Operational Leadership &nbsp;<span style="color:#C8A14A;">&bull;</span>&nbsp; Governance &nbsp;<span style="color:#C8A14A;">&bull;</span>&nbsp; Entrepreneurship
                  </p>
                </td>
                <td class="stack credentials-edu" width="46%" valign="top" style="width:46%; padding:0 0 0 22px; border-left:1px solid #E6DCC8;">
                  <p style="margin:0 0 10px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:10px; line-height:15px; mso-line-height-rule:exactly; letter-spacing:2.6px; text-transform:uppercase; font-weight:700; color:#9A7A31;">
                    Education
                  </p>
                  <p style="margin:0 0 2px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:13px; line-height:20px; mso-line-height-rule:exactly; font-weight:700; color:#0B1F3A;">
                    Executive MBA
                  </p>
                  <p style="margin:0 0 10px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:12px; line-height:19px; mso-line-height-rule:exactly; color:#4A5360;">
                    Ghana Institute of Management and Public Administration (GIMPA)
                  </p>
                  <p style="margin:0 0 2px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:13px; line-height:20px; mso-line-height-rule:exactly; font-weight:700; color:#0B1F3A;">
                    Bachelor of Arts
                  </p>
                  <p style="margin:0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:12px; line-height:19px; mso-line-height-rule:exactly; color:#4A5360;">
                    Kwame Nkrumah University of Science and Technology (KNUST)
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- ====================================================== -->
        <!-- 7. CALL TO ACTION                                      -->
        <!-- ====================================================== -->
        <tr>
          <td bgcolor="#0B1F3A" class="px" align="center" style="background-color:#0B1F3A; padding:42px 52px 40px 52px;">
            <p style="margin:0 0 10px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:10px; line-height:15px; mso-line-height-rule:exactly; letter-spacing:3px; text-transform:uppercase; font-weight:700; color:#D8B56A; text-align:center;">
              Let’s Connect
            </p>
            <h2 class="h2 mso-serif" style="margin:0 0 12px 0; padding:0; font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif; font-size:30px; line-height:36px; mso-line-height-rule:exactly; font-weight:600; color:#FFFFFF; text-align:center;">
              Interested in board opportunities, speaking engagements or strategic collaborations?
            </h2>
            <p class="mso-serif" style="margin:0 0 26px 0; padding:0; font-family:Georgia,'Times New Roman',serif; font-size:15px; line-height:24px; mso-line-height-rule:exactly; font-style:italic; color:#C9D3DF; text-align:center;">
              Christiana is available for board appointments, speaking engagements and strategic advisory opportunities.
            </p>

            <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="border-collapse:collapse; margin:0 auto;">
              <tr>
                <td align="center" bgcolor="#C8A14A" style="background-color:#C8A14A; border-radius:4px;">
                  <a href="${PORTFOLIO_URL}" target="_blank" style="display:inline-block; padding:15px 34px; font-family:Arial,Helvetica,sans-serif; font-size:11px; line-height:16px; mso-line-height-rule:exactly; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:#0B1F3A; text-decoration:none;">${cta} &rarr;</a>
                </td>
              </tr>
            </table>

            <p style="margin:22px 0 0 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:12px; line-height:20px; mso-line-height-rule:exactly; color:#C9D3DF; text-align:center;">
              <a href="mailto:christie@smic360.com" style="color:#FFFFFF; text-decoration:underline;">christie@smic360.com</a>
              &nbsp;&nbsp;<span style="color:#C8A14A;">&bull;</span>&nbsp;&nbsp;
              <a href="tel:+233244783099" style="color:#FFFFFF; text-decoration:underline;">+233 24 478 3099</a>
              &nbsp;&nbsp;<span style="color:#C8A14A;">&bull;</span>&nbsp;&nbsp; Accra, Ghana
            </p>
          </td>
        </tr>

        <!-- ====================================================== -->
        <!-- 8. FOOTER                                              -->
        <!-- ====================================================== -->
        <tr>
          <td bgcolor="#08172B" class="px" align="center" style="background-color:#08172B; padding:36px 48px 32px 48px;">
            <p style="margin:0 0 5px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:9px; line-height:14px; mso-line-height-rule:exactly; letter-spacing:2.6px; text-transform:uppercase; font-weight:700; color:#C8A14A; text-align:center;">
              From the Portfolio of
            </p>
            <p class="mso-serif" style="margin:0 0 3px 0; padding:0; font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif; font-size:24px; line-height:29px; mso-line-height-rule:exactly; font-weight:600; color:#FFFFFF; text-align:center;">
              Christiana Akua Feyie Yeboaa Okyere
            </p>
            <p style="margin:0 0 16px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:10px; line-height:16px; mso-line-height-rule:exactly; letter-spacing:1.4px; text-transform:uppercase; color:#9FB0C4; text-align:center;">
              ${roleTitle}
            </p>

            <!-- Social links -->
            <p class="footer-links" style="margin:0 0 14px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:11px; line-height:21px; mso-line-height-rule:exactly; color:#C9D3DF; text-align:center;">
              <a href="https://www.linkedin.com/in/christiana-okyere-1a264a17/" target="_blank" style="color:#FFFFFF; text-decoration:none; font-weight:600;">LinkedIn</a>
              &nbsp;<span style="color:#C8A14A;">&bull;</span>&nbsp;
              <a href="https://www.instagram.com/akuafeyie/" target="_blank" style="color:#FFFFFF; text-decoration:none; font-weight:600;">Instagram</a>
              &nbsp;<span style="color:#C8A14A;">&bull;</span>&nbsp;
              <a href="https://www.tiktok.com/@akuafeyie" target="_blank" style="color:#FFFFFF; text-decoration:none; font-weight:600;">TikTok</a>
              &nbsp;<span style="color:#C8A14A;">&bull;</span>&nbsp;
              <a href="https://www.youtube.com/channel/UCSrVtpDBnNV9fQA4bRcS_8g" target="_blank" style="color:#FFFFFF; text-decoration:none; font-weight:600;">YouTube</a>
              &nbsp;<span style="color:#C8A14A;">&bull;</span>&nbsp;
              <a href="https://web.facebook.com/akuafeyieofficial" target="_blank" style="color:#FFFFFF; text-decoration:none; font-weight:600;">Facebook</a>
            </p>

            <p style="margin:0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:11px; line-height:18px; mso-line-height-rule:exactly; text-align:center;">
              <a href="${PORTFOLIO_URL}" target="_blank" style="color:#D8B56A; text-decoration:none; letter-spacing:0.6px;">christie-porfolio.vercel.app</a>
            </p>

            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; margin:22px 0 0 0;">
              <tr>
                <td height="1" bgcolor="#1E3552" style="height:1px; background-color:#1E3552; font-size:1px; line-height:1px; mso-line-height-rule:exactly;">&nbsp;</td>
              </tr>
            </table>

            <p style="margin:18px 0 7px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:11px; line-height:18px; mso-line-height-rule:exactly; color:#8FA2B8; text-align:center;">
              You are receiving this email because you are a valued client, partner or contact of Christiana Akua Feyie Yeboaa Okyere.
            </p>
            <p style="margin:0 0 10px 0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:11px; line-height:18px; mso-line-height-rule:exactly; color:#8FA2B8; text-align:center;">
              &copy; 2026 Christiana Akua Feyie Yeboaa Okyere. All rights reserved.
            </p>
            <p style="margin:0; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:11px; line-height:18px; mso-line-height-rule:exactly; color:#C9D3DF; text-align:center;">
              <a href="mailto:christie@smic360.com?subject=Update%20my%20email%20preferences" style="color:#FFFFFF; text-decoration:underline;">Update your preferences</a>
              &nbsp;&nbsp;<span style="color:#C8A14A;">&bull;</span>&nbsp;&nbsp;
              <a href="mailto:christie@smic360.com?subject=Unsubscribe" style="color:#FFFFFF; text-decoration:underline;">Unsubscribe</a>
            </p>
          </td>
        </tr>

      </table>
      <!-- /NEWSLETTER CONTAINER -->

    </td>
  </tr>
</table>
<!-- /Email canvas -->

</body>
</html>`;
}

DEFAULT_TEMPLATES.forEach(t => {
  t.html = generateHtml(t);
});

export function generateHtml(template: EmailTemplate): string {
  const v = template.values;
  let raw: string;
  switch (template.id) {
    case 'christmas-2026-platform': raw = rChristmas2026(v, 'platform'); break;
    case 'christmas-2026-gmail': raw = rChristmas2026(v, 'gmail'); break;
    case 'christmas-2026-portfolio': raw = rChristmasPortfolio2026(v); break;
    case 'year-end-2026-smic360': raw = rYearEndSmic360(v); break;
    case 'year-end-2026-moonlight': raw = rYearEndMoonlight(v); break;
    case 'year-end-2026-personal': raw = rYearEndPersonal(v); break;
    case 'welcome': raw = rWelcome(v); break;
    case 'invoice': raw = rInvoice(v); break;
    case 'company-profile': raw = rCompanyProfile(v); break;
    case 'company-profile-full': raw = rCompanyProfileFull(v); break;
    case 'campaign-proposal': raw = rCampaignProposal(v); break;
    case 'newsletter': raw = rNewsletter(v); break;
    case 'brand-strategy-pitch': raw = rBrandPitch(v); break;
    case 'phoenix-enclave': raw = rPhoenixEnclave(v); break;
    case 'property-listing': raw = rPropertyListing(v); break;
    case 'homestay-booking': raw = rHomestayBooking(v); break;
    case 'purchase-order': raw = rPurchaseOrder(v); break;
    case 'rfq': raw = rRfq(v); break;
    case 'procurement-confirmation': raw = rProcurementConfirm(v); break;
    case 'consultation-booking': raw = rConsultationBooking(v); break;
    case 'project-update': raw = rProjectUpdate(v); break;
    case 'testimonial-request': raw = rTestimonialRequest(v); break;
    case 'event-invitation': raw = rEventInvitation(v); break;
    case 'system-alert': raw = rSystemAlert(v); break;
    case 'password-reset': raw = rPasswordReset(v); break;
    default: raw = rGeneric(v);
  }
  // The Year-End Gratitude suite ships complete branded footers of its own.
  if (template.id.startsWith('year-end-2026-')) return raw;
  return injectSeal(raw);
}

// ─── RENDERERS ───────────────────────────────────────────────────────────────

function rGeneric(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.header{padding:40px;text-align:center;border-bottom:1px solid ${SMIC.borderLight}}.content{padding:40px;text-align:center;color:${SMIC.text}}.h1{font-family:'Cormorant Garamond',serif;font-size:42px;font-weight:300;margin:0 0 20px;line-height:1.1}.h1 em,.h2 em{font-style:italic;color:${SMIC.gold}}.body{font-size:15px;line-height:1.8;color:${SMIC.muted};margin-bottom:30px}.btn{${GOLD_BTN}}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="header">${logoBlock()}</div><div class="content"><h1 class="h1">${v.heading || v.headline || ''}</h1><p class="body">${v.body || ''}</p>${v.cta ? `<a href="${v.ctaUrl || '#'}" class="btn">${v.cta}</a>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rWelcome(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.header{padding:40px;text-align:center;border-bottom:1px solid ${SMIC.borderLight}}.content{padding:40px;text-align:center;color:${SMIC.text}}.h1{font-family:'Cormorant Garamond',serif;font-size:42px;font-weight:300;margin:0 0 12px;line-height:1.1}.h1 em{font-style:italic;color:${SMIC.gold}}.tag{display:inline-block;font-size:9px;color:${SMIC.gold};letter-spacing:0.3em;text-transform:uppercase;border:1px solid ${SMIC.border};padding:6px 16px;margin-bottom:20px}.body{font-size:15px;line-height:1.8;color:${SMIC.muted};margin-bottom:30px}.btn{${GOLD_BTN}}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="header">${logoBlock()}</div><div class="content"><div class="tag">${v.projectType || ''}</div><h1 class="h1">${v.heading || ''}</h1><p class="body">${v.body || ''}</p>${v.cta ? `<a href="${v.ctaUrl || '#'}" class="btn">${v.cta}</a>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rInvoice(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{padding:40px 20px}.inv{max-width:700px;margin:0 auto;background:${SMIC.card};border:1px solid ${SMIC.border};padding:50px}.hdr{border-bottom:1px solid ${SMIC.borderLight};padding-bottom:30px;margin-bottom:40px}.logo{width:50px;height:50px;border-radius:6%;float:left;border:1px solid ${SMIC.border}}.brand{float:left;margin-left:15px;font-family:'Cormorant Garamond',serif;font-size:24px;color:${SMIC.gold};padding-top:10px}.inv-id{float:right;text-align:right;font-size:11px;letter-spacing:0.1em;padding-top:15px;color:${SMIC.dim}}.cl{clear:both}.client{margin-bottom:30px;font-size:13px;color:${SMIC.muted}}.client strong{color:${SMIC.text};display:block;margin-bottom:4px;font-size:10px;letter-spacing:0.2em;text-transform:uppercase}table{width:100%;border-collapse:collapse;margin-top:20px}th{text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:0.2em;color:${SMIC.dim};padding-bottom:15px;border-bottom:1px solid #1a1a1a}td{padding:16px 0;border-bottom:1px solid #111;color:${SMIC.muted};font-size:13px}.total td{border:none;color:${SMIC.text};font-size:18px;font-family:'Cormorant Garamond',serif;padding-top:30px}.total .lbl{color:${SMIC.dim};font-size:11px;letter-spacing:0.1em;text-transform:uppercase;font-family:'DM Sans',sans-serif}.total .amt{color:${SMIC.gold}}.bank{margin-top:30px;padding:20px;border:1px solid ${SMIC.borderLight};font-size:11px;color:${SMIC.muted};line-height:1.8;white-space:pre-line}</style></head><body><div class="outer"><div class="inv">${goldBar('INVOICE')}<div style="margin-top:40px"><div class="hdr"><img src="${LOGO_URL}" class="logo"><div class="brand">SMIC360 Ltd</div><div class="inv-id">${v.invoiceNumber || ''}<br>${v.invoiceDate || ''}</div><div class="cl"></div></div><div class="client"><strong>Billed To</strong>${v.clientName || ''}</div><table><thead><tr><th>Description</th><th style="text-align:right">Amount</th></tr></thead><tbody><tr><td>${v.item1 || ''}</td><td style="text-align:right">${v.item1Amount || ''}</td></tr><tr><td>${v.item2 || ''}</td><td style="text-align:right">${v.item2Amount || ''}</td></tr>${v.item3 ? `<tr><td>${v.item3}</td><td style="text-align:right">${v.item3Amount || ''}</td></tr>` : ''}<tr class="total"><td class="lbl">Total Due</td><td style="text-align:right" class="amt">${v.total || ''}</td></tr></tbody></table>${v.dueDate ? `<div style="margin-top:20px;font-size:12px;color:${SMIC.muted}">Payment due: <strong style="color:${SMIC.text}">${v.dueDate}</strong></div>` : ''}${v.bankDetails ? `<div class="bank"><strong style="color:${SMIC.gold};font-size:10px;letter-spacing:0.2em;text-transform:uppercase;display:block;margin-bottom:8px">Bank Details</strong>${v.bankDetails}</div>` : ''}</div></div></div></body></html>`;
}

function rCompanyProfile(v: Record<string, string>): string {
  return rCompanyProfileFull(v);
}

function rCampaignProposal(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.hdr{padding:40px;text-align:center;border-bottom:1px solid ${SMIC.borderLight}}.content{padding:40px;color:${SMIC.text}}.label{font-size:9px;color:${SMIC.gold};letter-spacing:0.3em;text-transform:uppercase;margin-bottom:10px;display:block;text-align:center}.h1{font-family:'Cormorant Garamond',serif;font-size:38px;font-weight:300;margin:0 0 8px;line-height:1.1;text-align:center}.h1 em{font-style:italic;color:${SMIC.gold}}.client{font-size:12px;color:${SMIC.dim};text-align:center;margin-bottom:24px}.body{font-size:14px;line-height:1.8;color:${SMIC.muted};margin-bottom:28px}.dlv{border-top:1px solid ${SMIC.borderLight};padding-top:24px}.dlv-title{font-size:10px;color:${SMIC.gold};letter-spacing:0.25em;text-transform:uppercase;margin-bottom:14px}.dlv-item{font-size:13px;color:${SMIC.muted};padding:10px 0;border-bottom:1px solid #111;line-height:1.6}.btn{${GOLD_BTN};text-align:center;display:block;margin-top:30px}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="hdr">${logoBlock(60, 16)}<div class="label">Campaign Proposal</div><div class="client">${v.clientName || ''} — ${v.projectName || ''}</div></div><div class="content"><h1 class="h1">${v.heading || ''}</h1><p class="body">${v.body || ''}</p>${v.deliverables ? `<div class="dlv"><div class="dlv-title">Key Deliverables</div>${v.deliverables.split('\n').map((l: string) => `<div class="dlv-item">${l}</div>`).join('')}</div>` : ''}${v.cta ? `<a href="${v.ctaUrl || '#'}" class="btn">${v.cta}</a>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rNewsletter(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.hdr{padding:50px 40px;text-align:center;background:#080808;border-bottom:1px solid ${SMIC.borderLight}}.brand-name{font-family:'Cormorant Garamond',serif;font-size:36px;color:${SMIC.text};letter-spacing:0.1em;margin-bottom:5px}.brand-name em{font-style:italic;color:${SMIC.gold}}.issue{font-size:9px;color:${SMIC.gold};letter-spacing:0.4em;text-transform:uppercase;margin-top:8px}.intro{padding:30px 40px;font-size:14px;color:${SMIC.muted};line-height:1.8;border-bottom:1px solid #111}.article{padding:36px 40px;border-bottom:1px solid #111}.cat{font-size:9px;color:${SMIC.dim};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:10px;display:block}.title{font-family:'Cormorant Garamond',serif;font-size:26px;color:${SMIC.text};line-height:1.3;margin-bottom:12px;font-weight:300}.title em{font-style:italic;color:${SMIC.gold}}.excerpt{font-size:14px;color:${SMIC.muted};line-height:1.7;margin-bottom:16px}.link{color:${SMIC.gold};text-decoration:none;font-size:11px;font-weight:600;letter-spacing:0.1em}.highlight{margin:24px 40px;padding:24px;background:#080808;border:1px solid ${SMIC.borderLight};font-size:13px;color:${SMIC.muted};line-height:1.7}.highlight strong{color:${SMIC.gold};font-size:10px;letter-spacing:0.2em;text-transform:uppercase;display:block;margin-bottom:8px}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="hdr">${logoBlock(50, 12)}<div class="brand-name">SMIC360 <em>Insights</em></div><div class="issue">${v.issue || ''}</div></div>${v.intro ? `<div class="intro">${v.intro}</div>` : ''}<div class="article"><span class="cat">${v.a1Tag || ''}</span><h3 class="title">${v.a1Title || ''}</h3><p class="excerpt">${v.a1Excerpt || ''}</p><a href="#" class="link">Read Article →</a></div><div class="article"><span class="cat">${v.a2Tag || ''}</span><h3 class="title">${v.a2Title || ''}</h3><p class="excerpt">${v.a2Excerpt || ''}</p><a href="#" class="link">Read Article →</a></div>${v.highlight ? `<div class="highlight"><strong>Featured</strong>${v.highlight}</div>` : ''}</div></div></body></html>`;
}

function rBrandPitch(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.hdr{padding:40px;text-align:center;border-bottom:1px solid ${SMIC.borderLight}}.content{padding:40px;color:${SMIC.text}}.label{font-size:9px;color:${SMIC.gold};letter-spacing:0.3em;text-transform:uppercase;display:block;text-align:center;margin-bottom:10px}.h1{font-family:'Cormorant Garamond',serif;font-size:38px;font-weight:300;margin:0 0 24px;line-height:1.1;text-align:center}.h1 em{font-style:italic;color:${SMIC.gold}}.section{margin-bottom:28px}.section-title{font-size:10px;color:${SMIC.gold};letter-spacing:0.25em;text-transform:uppercase;margin-bottom:10px}.body{font-size:14px;line-height:1.8;color:${SMIC.muted}}.outcomes{border-top:1px solid ${SMIC.borderLight};padding-top:24px;margin-top:10px}.outcome{font-size:13px;color:${SMIC.muted};padding:10px 0;border-bottom:1px solid #111}.btn{${GOLD_BTN};text-align:center;display:block;margin-top:30px}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="hdr">${logoBlock(60, 14)}<div class="label">${v.clientName || ''} • ${v.industry || ''}</div></div><div class="content"><h1 class="h1">${v.heading || ''}</h1><div class="section"><div class="section-title">The Challenge</div><p class="body">${v.challenge || ''}</p></div><div class="section"><div class="section-title">Our Approach</div><p class="body">${v.solution || ''}</p></div>${v.outcomes ? `<div class="outcomes"><div class="section-title">Expected Outcomes</div>${v.outcomes.split('\n').map((l: string) => `<div class="outcome">${l}</div>`).join('')}</div>` : ''}${v.cta ? `<a href="${v.ctaUrl || '#'}" class="btn">${v.cta}</a>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rPhoenixEnclave(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.ticker{background:linear-gradient(90deg,${SMIC.gold},${SMIC.goldLight},${SMIC.gold});padding:9px;text-align:center;font-size:10px;font-weight:600;letter-spacing:0.32em;color:#080808;text-transform:uppercase}.content{padding:40px;text-align:center;color:${SMIC.text}}.label{color:${SMIC.gold};font-size:9px;letter-spacing:0.35em;text-transform:uppercase;margin-bottom:6px;display:block}.loc{font-size:11px;color:${SMIC.dim};margin-bottom:4px}.phase{font-size:10px;color:${SMIC.gold};letter-spacing:0.2em;margin-bottom:20px;display:block}.h1{font-family:'Cormorant Garamond',serif;font-size:40px;font-weight:300;margin:0 0 8px;line-height:1.1}.h1 em{font-style:italic;color:${SMIC.gold}}.price{font-family:'Cormorant Garamond',serif;font-size:26px;color:${SMIC.gold};margin:16px 0 24px}.body{font-size:14px;line-height:1.8;color:${SMIC.muted};margin-bottom:28px}.features{text-align:left;border-top:1px solid ${SMIC.borderLight};padding-top:24px;margin-bottom:28px}.feat{font-size:13px;color:${SMIC.muted};padding:9px 0;border-bottom:1px solid #111;line-height:1.5}.btn{${GOLD_BTN}}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="ticker">${v.location || ''} • ${v.propertyName || ''}</div><div class="content"><span class="label">${v.propertyName || ''}</span><div class="loc">${v.location || ''}</div><span class="phase">${v.phase || ''}</span><h1 class="h1">${v.heroText || ''}</h1><div class="price">${v.price || ''}</div><p class="body">${v.body || ''}</p>${v.features ? `<div class="features">${v.features.split('\n').map((l: string) => `<div class="feat">${l}</div>`).join('')}</div>` : ''}${v.cta ? `<a href="${v.ctaUrl || '#'}" class="btn">${v.cta}</a>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rPropertyListing(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.top{background:linear-gradient(135deg,${SMIC.gold},${SMIC.goldLight});padding:10px;text-align:center;font-size:10px;font-weight:700;letter-spacing:0.3em;color:#080808;text-transform:uppercase}.content{padding:40px;color:${SMIC.text}}.type{font-size:9px;color:${SMIC.gold};letter-spacing:0.3em;text-transform:uppercase;margin-bottom:8px;display:block}.h1{font-family:'Cormorant Garamond',serif;font-size:34px;font-weight:300;margin:0 0 6px}.address{color:${SMIC.muted};font-size:13px;margin-bottom:20px}.price{font-family:'Cormorant Garamond',serif;font-size:28px;color:${SMIC.gold};margin-bottom:20px}.specs{display:flex;gap:24px;border-top:1px solid ${SMIC.borderLight};padding-top:18px;margin-bottom:20px}.spec{text-align:center;flex:1}.spec-num{font-size:20px;font-weight:600;color:${SMIC.text}}.spec-label{font-size:9px;color:${SMIC.dim};letter-spacing:0.2em;text-transform:uppercase}.body{font-size:14px;color:${SMIC.muted};line-height:1.8;margin-bottom:28px}.btn{${GOLD_BTN}}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="top">${v.propertyType || 'Property Listing'}</div><div class="content"><span class="type">${v.propertyType || ''}</span><h1 class="h1">${v.address || ''}</h1><div class="price">${v.price || ''}</div><div class="specs"><div class="spec"><div class="spec-num">${v.bedrooms || '—'}</div><div class="spec-label">Beds</div></div><div class="spec"><div class="spec-num">${v.bathrooms || '—'}</div><div class="spec-label">Baths</div></div><div class="spec"><div class="spec-num">${v.area || '—'}</div><div class="spec-label">Area</div></div></div><p class="body">${v.description || ''}</p>${v.cta ? `<a href="${v.ctaUrl || '#'}" class="btn">${v.cta}</a>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rHomestayBooking(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.hdr{padding:40px;text-align:center;border-bottom:1px solid ${SMIC.borderLight}}.content{padding:40px;color:${SMIC.text}}.label{font-size:9px;color:${SMIC.gold};letter-spacing:0.3em;text-transform:uppercase;display:block;text-align:center;margin-bottom:10px}.h1{font-family:'Cormorant Garamond',serif;font-size:36px;font-weight:300;margin:0 0 20px;line-height:1.1;text-align:center}.h1 em{font-style:italic;color:${SMIC.gold}}.dates{display:flex;gap:20px;margin-bottom:24px;border-top:1px solid ${SMIC.borderLight};padding-top:20px}.date-box{flex:1;text-align:center;padding:16px;background:#080808;border:1px solid ${SMIC.borderLight}}.date-label{font-size:9px;color:${SMIC.dim};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:6px}.date-val{font-size:15px;color:${SMIC.text};font-weight:600}.body{font-size:14px;line-height:1.8;color:${SMIC.muted};margin-bottom:24px}.amenities{border-top:1px solid ${SMIC.borderLight};padding-top:20px;margin-bottom:24px}.amen-title{font-size:10px;color:${SMIC.gold};letter-spacing:0.25em;text-transform:uppercase;margin-bottom:12px}.amen{font-size:13px;color:${SMIC.muted};padding:8px 0;border-bottom:1px solid #111}.btn{${GOLD_BTN}}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="hdr">${logoBlock(60, 14)}<div class="label">${v.propertyName || ''}</div></div><div class="content"><h1 class="h1">Booking <em>Confirmed</em></h1><div class="dates"><div class="date-box"><div class="date-label">Check-in</div><div class="date-val">${v.checkIn || ''}</div></div><div class="date-box"><div class="date-label">Check-out</div><div class="date-val">${v.checkOut || ''}</div></div></div><p class="body">${v.body || ''}</p>${v.amenities ? `<div class="amenities"><div class="amen-title">Amenities</div>${v.amenities.split('\n').map((l: string) => `<div class="amen">${l}</div>`).join('')}</div>` : ''}${v.cta ? `<a href="${v.ctaUrl || '#'}" class="btn">${v.cta}</a>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rPurchaseOrder(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{padding:40px 20px}.po{max-width:700px;margin:0 auto;background:${SMIC.card};border:1px solid ${SMIC.border};padding:50px}.hdr{border-bottom:1px solid ${SMIC.borderLight};padding-bottom:30px;margin-bottom:30px}.logo{width:50px;height:50px;border-radius:6%;float:left;border:1px solid ${SMIC.border}}.brand{float:left;margin-left:15px;font-family:'Cormorant Garamond',serif;font-size:22px;color:${SMIC.gold};padding-top:10px}.po-id{float:right;text-align:right;font-size:11px;letter-spacing:0.1em;padding-top:10px;color:${SMIC.dim}}.cl{clear:both}.meta{margin-bottom:30px;font-size:13px;color:${SMIC.muted}}.meta strong{color:${SMIC.text}}table{width:100%;border-collapse:collapse;margin:20px 0}th{text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:0.2em;color:${SMIC.dim};padding-bottom:15px;border-bottom:1px solid #1a1a1a}td{padding:14px 0;border-bottom:1px solid #111;color:${SMIC.muted};font-size:13px}.total td{border:none;color:${SMIC.text};font-size:16px;font-family:'Cormorant Garamond',serif;padding-top:25px}.total .amt{color:${SMIC.gold}}.delivery{margin-top:30px;padding:20px;border:1px solid ${SMIC.borderLight};font-size:12px;color:${SMIC.muted};white-space:pre-line}.delivery strong{color:${SMIC.gold};font-size:10px;letter-spacing:0.2em;text-transform:uppercase;display:block;margin-bottom:8px}</style></head><body><div class="outer"><div class="po">${goldBar('PURCHASE ORDER')}<div style="margin-top:40px"><div class="hdr"><img src="${LOGO_URL}" class="logo"><div class="brand">SMIC360 Ltd</div><div class="po-id">${v.poNumber || ''}<br>${v.orderDate || ''}</div><div class="cl"></div></div><div class="meta"><strong>Vendor:</strong> ${v.vendor || ''}</div><table><thead><tr><th>Item</th><th>Qty</th><th style="text-align:right">Unit Price</th></tr></thead><tbody><tr><td>${v.item1 || ''}</td><td>${v.item1Qty || ''}</td><td style="text-align:right">${v.item1Price || ''}</td></tr><tr><td>${v.item2 || ''}</td><td>${v.item2Qty || ''}</td><td style="text-align:right">${v.item2Price || ''}</td></tr><tr class="total"><td colspan="2" style="color:${SMIC.dim};font-size:11px;letter-spacing:0.1em;text-transform:uppercase;font-family:'DM Sans',sans-serif">Total</td><td style="text-align:right" class="amt">${v.total || ''}</td></tr></tbody></table>${v.deliveryDate || v.deliveryAddress ? `<div class="delivery"><strong>Delivery</strong>${v.deliveryDate ? `Required by: ${v.deliveryDate}` : ''}${v.deliveryAddress ? `\n\n${v.deliveryAddress}` : ''}</div>` : ''}</div></div></div></body></html>`;
}

function rRfq(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.content{padding:40px;color:${SMIC.text}}.label{color:${SMIC.gold};font-size:9px;letter-spacing:0.3em;text-transform:uppercase;margin-bottom:8px;display:block;text-align:center}.h1{font-family:'Cormorant Garamond',serif;font-size:32px;font-weight:300;margin:0 0 20px;text-align:center;line-height:1.1}.h1 em{font-style:italic;color:${SMIC.gold}}.meta{font-size:12px;color:${SMIC.muted};margin-bottom:20px;line-height:1.8;text-align:center}.meta strong{color:${SMIC.text}}.body{font-size:14px;color:${SMIC.muted};line-height:1.8;margin-bottom:20px}.specs{margin:20px 0;padding:20px;border:1px solid ${SMIC.borderLight}}.specs dt{font-size:9px;color:${SMIC.gold};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:4px}.specs dd{font-size:13px;color:${SMIC.muted};margin:0 0 14px;padding:0}.instructions{margin-top:24px;padding:20px;background:#080808;border:1px solid ${SMIC.borderLight};font-size:12px;color:${SMIC.muted};line-height:1.7}.instructions strong{color:${SMIC.gold};font-size:10px;letter-spacing:0.2em;text-transform:uppercase;display:block;margin-bottom:8px}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card">${goldBar('REQUEST FOR QUOTATION')}<div class="content"><span class="label">${v.rfqNumber || ''}</span><h1 class="h1">${v.subject || ''}</h1><div class="meta"><strong>Issue Date:</strong> ${v.issueDate || ''}<br><strong>Closing Date:</strong> ${v.closingDate || ''}</div><p class="body">${v.description || ''}</p><dl class="specs"><dt>Estimated Quantity</dt><dd>${v.quantity || ''}</dd><dt>Delivery Location</dt><dd>${v.deliveryLocation || ''}</dd></dl>${v.instructions ? `<div class="instructions"><strong>Submission Instructions</strong>${v.instructions}</div>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rProcurementConfirm(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.hdr{padding:40px;text-align:center;border-bottom:1px solid ${SMIC.borderLight}}.content{padding:40px;color:${SMIC.text}}.label{font-size:9px;color:${SMIC.gold};letter-spacing:0.3em;text-transform:uppercase;display:block;text-align:center;margin-bottom:10px}.h1{font-family:'Cormorant Garamond',serif;font-size:38px;font-weight:300;margin:0 0 20px;line-height:1.1;text-align:center}.h1 em{font-style:italic;color:${SMIC.gold}}.meta{font-size:12px;color:${SMIC.muted};margin-bottom:20px;text-align:center}.meta strong{color:${SMIC.text}}.body{font-size:14px;line-height:1.8;color:${SMIC.muted};margin-bottom:24px}.items{border-top:1px solid ${SMIC.borderLight};padding-top:20px;margin-bottom:24px}.item{font-size:13px;color:${SMIC.muted};padding:10px 0;border-bottom:1px solid #111}.timeline{padding:20px;background:#080808;border:1px solid ${SMIC.borderLight};font-size:12px;color:${SMIC.muted};line-height:1.7}.timeline strong{color:${SMIC.gold};font-size:10px;letter-spacing:0.2em;text-transform:uppercase;display:block;margin-bottom:8px}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="hdr">${logoBlock(60, 14)}<div class="label">${v.orderNumber || ''}</div></div><div class="content"><h1 class="h1">${v.heading || ''}</h1><div class="meta"><strong>Client:</strong> ${v.clientName || ''}<br><strong>Confirmed:</strong> ${v.confirmDate || ''}</div><p class="body">${v.body || ''}</p>${v.items ? `<div class="items">${v.items.split('\n').map((l: string) => `<div class="item">${l}</div>`).join('')}</div>` : ''}${v.estimatedDelivery ? `<div class="timeline"><strong>Timeline</strong>Estimated Delivery: ${v.estimatedDelivery}${v.notes ? `<br><br>${v.notes}` : ''}</div>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rConsultationBooking(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.hdr{padding:40px;text-align:center;border-bottom:1px solid ${SMIC.borderLight}}.content{padding:40px;color:${SMIC.text}}.label{font-size:9px;color:${SMIC.gold};letter-spacing:0.3em;text-transform:uppercase;display:block;text-align:center;margin-bottom:10px}.h1{font-family:'Cormorant Garamond',serif;font-size:38px;font-weight:300;margin:0 0 20px;line-height:1.1;text-align:center}.h1 em{font-style:italic;color:${SMIC.gold}}.body{font-size:14px;line-height:1.8;color:${SMIC.muted};margin-bottom:24px}.details{border-top:1px solid ${SMIC.borderLight};padding-top:20px;margin-bottom:24px}.detail{display:flex;gap:12px;padding:12px 0;border-bottom:1px solid #111;font-size:13px;color:${SMIC.muted}}.detail strong{color:${SMIC.gold};font-size:10px;letter-spacing:0.15em;text-transform:uppercase;min-width:120px;display:inline-block}.location{padding:20px;background:#080808;border:1px solid ${SMIC.borderLight};font-size:12px;color:${SMIC.muted};line-height:1.8;white-space:pre-line}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="hdr">${logoBlock(60, 14)}<div class="label">${v.serviceType || ''}</div></div><div class="content"><h1 class="h1">${v.heading || ''}</h1><p class="body">${v.body || ''}</p><div class="details"><div class="detail"><strong>Client</strong>${v.clientName || ''}</div><div class="detail"><strong>Date & Time</strong>${v.date || ''}</div><div class="detail"><strong>Service</strong>${v.serviceType || ''}</div></div>${v.location ? `<div class="location">${v.location}</div>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rProjectUpdate(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.hdr{padding:40px;text-align:center;border-bottom:1px solid ${SMIC.borderLight}}.content{padding:40px;color:${SMIC.text}}.label{font-size:9px;color:${SMIC.gold};letter-spacing:0.3em;text-transform:uppercase;display:block;text-align:center;margin-bottom:10px}.h1{font-family:'Cormorant Garamond',serif;font-size:38px;font-weight:300;margin:0 0 8px;line-height:1.1;text-align:center}.h1 em{font-style:italic;color:${SMIC.gold}}.client{font-size:12px;color:${SMIC.dim};text-align:center;margin-bottom:24px}.body{font-size:14px;line-height:1.8;color:${SMIC.muted};margin-bottom:28px}.section{border-top:1px solid ${SMIC.borderLight};padding-top:20px;margin-bottom:24px}.section-title{font-size:10px;color:${SMIC.gold};letter-spacing:0.25em;text-transform:uppercase;margin-bottom:10px}.task{font-size:13px;color:${SMIC.muted};padding:8px 0;border-bottom:1px solid #111}.next{padding:16px 20px;background:#080808;border:1px solid ${SMIC.borderLight};font-size:12px;color:${SMIC.muted}}.next strong{color:${SMIC.gold};font-size:10px;letter-spacing:0.2em;text-transform:uppercase;display:block;margin-bottom:6px}.btn{${GOLD_BTN};text-align:center;display:block;margin-top:24px}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="hdr">${logoBlock(60, 14)}<div class="label">${v.projectName || ''} — ${v.milestone || ''}</div><div class="client">${v.clientName || ''}</div></div><div class="content"><h1 class="h1">${v.heading || ''}</h1><p class="body">${v.body || ''}</p>${v.completedTasks ? `<div class="section"><div class="section-title">Completed</div>${v.completedTasks.split('\n').map((l: string) => `<div class="task">${l}</div>`).join('')}</div>` : ''}${v.nextSteps ? `<div class="section"><div class="section-title">Next Steps</div>${v.nextSteps.split('\n').map((l: string) => `<div class="task">${l}</div>`).join('')}</div>` : ''}${v.nextMilestone ? `<div class="next"><strong>Next Milestone</strong>${v.nextMilestone}</div>` : ''}${v.cta ? `<a href="${v.ctaUrl || '#'}" class="btn">${v.cta}</a>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rTestimonialRequest(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.hdr{padding:40px;text-align:center;border-bottom:1px solid ${SMIC.borderLight}}.content{padding:40px;text-align:center;color:${SMIC.text}}.label{font-size:9px;color:${SMIC.gold};letter-spacing:0.3em;text-transform:uppercase;display:block;margin-bottom:10px}.h1{font-family:'Cormorant Garamond',serif;font-size:42px;font-weight:300;margin:0 0 20px;line-height:1.1}.h1 em{font-style:italic;color:${SMIC.gold}}.body{font-size:15px;line-height:1.8;color:${SMIC.muted};margin-bottom:30px}.stars{font-size:28px;color:${SMIC.gold};letter-spacing:4px;margin-bottom:24px}.btn{${GOLD_BTN}}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="hdr">${logoBlock()}</div><div class="content"><div class="label">${v.projectName || ''}</div><h1 class="h1">${v.heading || ''}</h1><div class="stars">★★★★★</div><p class="body">${v.body || ''}</p>${v.cta ? `<a href="${v.ctaUrl || '#'}" class="btn">${v.cta}</a>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rEventInvitation(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.content{padding:40px;text-align:center;color:${SMIC.text}}.label{font-size:9px;color:${SMIC.gold};letter-spacing:0.3em;text-transform:uppercase;display:block;margin-bottom:10px}.h1{font-family:'Cormorant Garamond',serif;font-size:42px;font-weight:300;margin:0 0 20px;line-height:1.1}.h1 em{font-style:italic;color:${SMIC.gold}}.body{font-size:15px;line-height:1.8;color:${SMIC.muted};margin-bottom:28px}.event-details{border-top:1px solid ${SMIC.borderLight};padding-top:24px;margin-bottom:28px}.evt{padding:14px 0;border-bottom:1px solid #111;font-size:13px;color:${SMIC.muted};text-align:left}.evt strong{color:${SMIC.gold};font-size:10px;letter-spacing:0.2em;text-transform:uppercase;display:inline-block;min-width:100px}.deadline{font-size:11px;color:${SMIC.dim};margin-top:16px}.btn{${GOLD_BTN}}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card">${goldBar('You\'re Invited')}<div class="content"><div class="label">${v.eventName || ''}</div><h1 class="h1">${v.heading || ''}</h1><p class="body">${v.body || ''}</p><div class="event-details"><div class="evt"><strong>Event</strong>${v.eventName || ''}</div><div class="evt"><strong>Date</strong>${v.date || ''}</div><div class="evt"><strong>Venue</strong>${v.venue || ''}</div></div>${v.cta ? `<a href="${v.ctaUrl || '#'}" class="btn">${v.cta}</a>` : ''}${v.rsvpDeadline ? `<div class="deadline">RSVP by ${v.rsvpDeadline}</div>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rSystemAlert(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.sev{padding:8px;text-align:center;font-size:10px;font-weight:700;letter-spacing:0.3em;text-transform:uppercase;color:#080808}.sev.warning{background:#C9963A}.sev.critical{background:#c94c3a}.sev.info{background:#3a8ec9}.content{padding:40px;color:${SMIC.text}}.label{font-size:9px;color:${SMIC.gold};letter-spacing:0.3em;text-transform:uppercase;display:block;margin-bottom:10px}.h1{font-family:'Cormorant Garamond',serif;font-size:38px;font-weight:300;margin:0 0 20px;line-height:1.1;text-align:center}.h1 em{font-style:italic;color:${SMIC.gold}}.body{font-size:14px;line-height:1.8;color:${SMIC.muted};margin-bottom:24px}.timing{border-top:1px solid ${SMIC.borderLight};padding-top:20px;margin-bottom:20px}.time-row{padding:10px 0;border-bottom:1px solid #111;font-size:13px;color:${SMIC.muted}}.time-row strong{color:${SMIC.gold};font-size:10px;letter-spacing:0.15em;text-transform:uppercase;display:inline-block;min-width:100px}.impact{padding:16px 20px;background:#080808;border:1px solid ${SMIC.borderLight};font-size:12px;color:${SMIC.muted};line-height:1.7}.impact strong{color:${SMIC.gold};font-size:10px;letter-spacing:0.2em;text-transform:uppercase;display:block;margin-bottom:6px}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="sev ${(v.severity || 'info').toLowerCase()}">${v.severity || 'Info'}</div><div class="content"><h1 class="h1">${v.heading || ''}</h1><p class="body">${v.body || ''}</p><div class="timing"><div class="time-row"><strong>Start</strong>${v.startTime || ''}</div><div class="time-row"><strong>End</strong>${v.endTime || ''}</div></div>${v.impact ? `<div class="impact"><strong>Impact</strong>${v.impact}</div>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rPasswordReset(v: Record<string, string>): string {
  return `<!DOCTYPE html><html><head>${HEAD}<style>${BASE_CSS}.outer{background:${SMIC.bg};padding:40px 20px}.card{${CARD}}.header{padding:40px;text-align:center;border-bottom:1px solid ${SMIC.borderLight}}.content{padding:40px;text-align:center;color:${SMIC.text}}.h1{font-family:'Cormorant Garamond',serif;font-size:42px;font-weight:300;margin:0 0 20px;line-height:1.1}.h1 em{font-style:italic;color:${SMIC.gold}}.body{font-size:15px;line-height:1.8;color:${SMIC.muted};margin-bottom:30px}.btn{${GOLD_BTN}}.note{margin-top:24px;font-size:11px;color:${SMIC.dim};line-height:1.6}.footer{${FOOTER}}</style></head><body><div class="outer"><div class="card"><div class="header">${logoBlock()}</div><div class="content"><h1 class="h1">${v.heading || ''}</h1><p class="body">${v.body || ''}</p>${v.cta ? `<a href="${v.ctaUrl || '#'}" class="btn">${v.cta}</a>` : ''}${v.note ? `<div class="note">${v.note}</div>` : ''}</div>${footer()}</div></div></body></html>`;
}

function rCompanyProfileFull(v: Record<string, string>): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SMIC360 Limited — Advertising | Branding | Marketing</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</head>

<body style="margin:0;padding:0;background:#000000;font-family:'DM Sans',Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#000000;padding:32px 0;">
<tr><td align="center">

<table width="768" cellpadding="0" cellspacing="0" style="max-width:768px;width:100%;">

<tr>
<td style="background:#1A1208;padding:10px 28px;border-radius:12px 12px 0 0;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td style="color:#9A8C7A;font-size:11px;letter-spacing:2px;font-family:'DM Sans',Arial,sans-serif;font-weight:500;">
        EST. 2006 &middot; ACCRA, GHANA
      </td>
      <td align="right" style="color:#9A8C7A;font-size:11px;letter-spacing:1px;font-family:'DM Sans',Arial,sans-serif;">
        <a href="tel:+233203361155" style="color:#C9A84C;text-decoration:none;">020 336 1155</a>
        &nbsp;&middot;&nbsp;
        <a href="tel:+233541665108" style="color:#C9A84C;text-decoration:none;">054 166 5108</a>
      </td>
    </tr>
  </table>
</td>
</tr>

<tr>
<td style="background:#1A1208;padding:0;position:relative;">
  <img src="${HERO_IMG}"
       alt="SMIC360 — Premium Advertising Agency"
       style="width:100%;height:480px;object-fit:cover;object-position:top;display:block;opacity:0.55;">
  <table width="100%" cellpadding="0" cellspacing="0" style="position:relative;margin-top:-180px;">
    <tr>
      <td style="padding:0 48px 48px;">
        <div style="width:52px;height:3px;background:#C9A84C;margin-bottom:22px;"></div>
        <div style="margin-bottom:12px;">
          <img src="${LOGO_CLOUD}"
               alt="SMIC360 Logo"
               style="width:72px;height:72px;object-fit:contain;border-radius:8px;display:block;">
        </div>
        <div style="font-family:'Playfair Display',Georgia,serif;font-size:46px;font-weight:900;
                    color:#FFFFFF;line-height:1;letter-spacing:-1px;margin-bottom:6px;">
          SMIC<span style="color:#C9A84C;">360</span>
        </div>
        <div style="font-family:'DM Sans',Arial,sans-serif;font-size:11px;font-weight:500;
                    letter-spacing:5px;color:#C9A84C;text-transform:uppercase;margin-bottom:28px;">
          Limited
        </div>
        <div style="font-family:'DM Sans',Arial,sans-serif;font-size:13px;font-weight:300;
                    letter-spacing:4px;color:#D8CCBA;text-transform:uppercase;">
                  Advertising &amp; Marketing &nbsp;|&nbsp; Real Estate Development &nbsp;|&nbsp; Procurement &amp; Supply Solutions
        </div>
      </td>
    </tr>
  </table>
</td>
</tr>

<tr>
<td style="background:#C9A84C;padding:20px 48px;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td>
        <div style="font-family:'Playfair Display',Georgia,serif;font-size:22px;font-weight:700;
                    color:#1A1208;line-height:1.3;">
          ${v.headline || ''}
        </div>
      </td>
      <td width="120" align="right" style="padding-left:20px;">
        <a href="mailto:smic360ltd@gmail.com"
           style="display:inline-block;background:#1A1208;color:#C9A84C;
                  font-family:'DM Sans',Arial,sans-serif;font-size:12px;font-weight:600;
                  text-decoration:none;padding:10px 18px;border-radius:6px;
                  letter-spacing:1px;white-space:nowrap;">
          GET IN TOUCH
        </a>
      </td>
    </tr>
  </table>
</td>
</tr>

<tr>
<td style="background:#FEFCF7;padding:52px 48px 44px;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td width="54%" style="vertical-align:top;padding-right:32px;">
        <div style="font-size:10px;font-weight:600;letter-spacing:4px;color:#C9A84C;
                    text-transform:uppercase;margin-bottom:14px;">Who We Are</div>
        <div style="font-family:'Playfair Display',Georgia,serif;font-size:30px;font-weight:700;
                    color:#1A1208;line-height:1.2;margin-bottom:20px;">
          ${v.whoHeading || ''}
        </div>
        <p style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;color:#4A4036;
                  line-height:1.85;margin:0 0 18px;">
          ${v.whoBody1 || ''}
        </p>
        <p style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;color:#4A4036;
                  line-height:1.85;margin:0;">
          ${v.whoBody2 || ''}
        </p>
      </td>
      <td width="46%" style="vertical-align:top;">
        <img src="${TEAM_IMG}"
             alt="SMIC360 team"
             style="width:100%;height:360px;object-fit:cover;object-position:top;border-radius:10px;display:block;">
        <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;">
          <tr>
            <td style="padding:2px;">
              <div style="background:#1A1208;border-radius:8px;padding:12px 14px;text-align:center;">
                <div style="font-family:'Playfair Display',serif;font-size:22px;color:#C9A84C;font-weight:700;">18+</div>
                <div style="font-size:10px;color:#9A8C7A;letter-spacing:1.5px;text-transform:uppercase;margin-top:2px;">Years Active</div>
              </div>
            </td>
            <td style="padding:2px;">
              <div style="background:#1A1208;border-radius:8px;padding:12px 14px;text-align:center;">
                <div style="font-family:'Playfair Display',serif;font-size:22px;color:#C9A84C;font-weight:700;">30+</div>
                <div style="font-size:10px;color:#9A8C7A;letter-spacing:1.5px;text-transform:uppercase;margin-top:2px;">Clients Served</div>
              </div>
            </td>
            <td style="padding:2px;">
              <div style="background:#1A1208;border-radius:8px;padding:12px 14px;text-align:center;">
                <div style="font-family:'Playfair Display',serif;font-size:22px;color:#C9A84C;font-weight:700;">3</div>
                <div style="font-size:10px;color:#9A8C7A;letter-spacing:1.5px;text-transform:uppercase;margin-top:2px;">Core Pillars</div>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</td>
</tr>

<tr>
<td style="background:#1A1208;padding:40px 48px;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td width="50%" style="vertical-align:top;padding-right:24px;border-right:1px solid #2E2518;">
        <div style="font-size:10px;font-weight:600;letter-spacing:3px;color:#C9A84C;
                    text-transform:uppercase;margin-bottom:10px;">Our Vision</div>
        <p style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;color:#D8CCBA;
                  line-height:1.8;margin:0;">
          ${v.vision || ''}
        </p>
      </td>
      <td width="50%" style="vertical-align:top;padding-left:24px;">
        <div style="font-size:10px;font-weight:600;letter-spacing:3px;color:#C9A84C;
                    text-transform:uppercase;margin-bottom:10px;">Our Mission</div>
        <p style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;color:#D8CCBA;
                  line-height:1.8;margin:0;">
          ${v.mission || ''}
        </p>
      </td>
    </tr>
  </table>
</td>
</tr>

<tr>
<td style="background:#FEFCF7;padding:52px 48px 8px;">
  <div style="font-size:10px;font-weight:600;letter-spacing:4px;color:#C9A84C;
              text-transform:uppercase;margin-bottom:12px;">Our Core Solutions</div>
  <div style="font-family:'Playfair Display',Georgia,serif;font-size:32px;font-weight:700;
              color:#1A1208;line-height:1.2;">
    A Fully Integrated 360&deg; Approach
  </div>
  <p style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;color:#4A4036;
            line-height:1.85;margin:18px 0 0;">
    At SMIC360, we drive growth by aligning strategy with execution across three critical business pillars. We eliminate fragmentation by providing seamless, results-driven experiences across the entire value chain.
  </p>
  <div style="width:44px;height:3px;background:#C9A84C;margin-top:18px;"></div>
</td>
</tr>

<tr>
<td style="background:#FEFCF7;padding:28px 48px 0;">
  <div style="background:#1A1208;border-radius:10px;overflow:hidden;">
    <img src="${HERO_IMG}"
         alt="Advertising &amp; Marketing"
         style="width:100%;height:220px;object-fit:cover;object-position:top;display:block;opacity:0.75;">
    <div style="padding:28px 28px 24px;">
      <div style="font-size:9px;font-weight:600;letter-spacing:3px;color:#C9A84C;
                  text-transform:uppercase;margin-bottom:8px;">I</div>
      <div style="font-family:'Playfair Display',serif;font-size:20px;color:#fff;
                  font-weight:700;margin-bottom:8px;">Advertising &amp; Marketing</div>
      <p style="font-family:'DM Sans',Arial,sans-serif;font-size:13px;color:#9A8C7A;
                line-height:1.7;margin:0 0 22px;">
        Laying the Foundation for Brand Power &amp; Market Dominance &mdash; a comprehensive ecosystem of creative and strategic services designed to build powerful, memorable brands that achieve sustainable growth.
      </p>
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td width="50%" style="vertical-align:top;padding-right:14px;padding-bottom:16px;">
            <div style="border-left:2px solid #C9A84C;padding-left:12px;">
              <div style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;font-weight:600;
                          color:#fff;margin-bottom:5px;">Strategy &amp; Advisory</div>
              <p style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;color:#9A8C7A;
                        line-height:1.65;margin:0;">
                We define your path to success through brand positioning, market entry strategies, and data-informed business advisory.
              </p>
            </div>
          </td>
          <td width="50%" style="vertical-align:top;padding-left:14px;padding-bottom:16px;">
            <div style="border-left:2px solid #C9A84C;padding-left:12px;">
              <div style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;font-weight:600;
                          color:#fff;margin-bottom:5px;">Branding &amp; Creative</div>
              <p style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;color:#9A8C7A;
                        line-height:1.65;margin:0;">
                Our team crafts compelling corporate identities and visual communication designs that resonate across digital and traditional platforms.
              </p>
            </div>
          </td>
        </tr>
        <tr>
          <td width="50%" style="vertical-align:top;padding-right:14px;">
            <div style="border-left:2px solid #C9A84C;padding-left:12px;">
              <div style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;font-weight:600;
                          color:#fff;margin-bottom:5px;">Campaign Execution</div>
              <p style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;color:#9A8C7A;
                        line-height:1.65;margin:0;">
                We bring ideas to life through integrated marketing, leveraging social media, search, and high-impact experiential activations.
              </p>
            </div>
          </td>
          <td width="50%" style="vertical-align:top;padding-left:14px;">
            <div style="border-left:2px solid #C9A84C;padding-left:12px;">
              <div style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;font-weight:600;
                          color:#fff;margin-bottom:5px;">Media &amp; Production</div>
              <p style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;color:#9A8C7A;
                        line-height:1.65;margin:0;">
                We maximise your reach through expert media buying, out-of-home (OOH) execution, and high-quality print management.
              </p>
            </div>
          </td>
        </tr>
      </table>
    </div>
  </div>
</td>
</tr>

<tr>
<td style="background:#FEFCF7;padding:14px 48px 0;">
  <div style="background:#1A1208;border-radius:10px;overflow:hidden;">
    <img src="${RE_IMG}"
         alt="Real Estate Development"
         style="width:100%;height:220px;object-fit:cover;object-position:top;display:block;opacity:0.75;">
    <div style="padding:28px 28px 24px;">
      <div style="font-size:9px;font-weight:600;letter-spacing:3px;color:#C9A84C;
                  text-transform:uppercase;margin-bottom:8px;">II</div>
      <div style="font-family:'Playfair Display',serif;font-size:20px;color:#fff;
                  font-weight:700;margin-bottom:8px;">Real Estate Development</div>
      <p style="font-family:'DM Sans',Arial,sans-serif;font-size:13px;color:#9A8C7A;
                line-height:1.7;margin:0 0 22px;">
        Transforming Potential into Premium Assets &mdash; our real estate division focuses on the full lifecycle of property development and asset management, ensuring architectural excellence and maximum investment value.
      </p>
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td width="50%" style="vertical-align:top;padding-right:14px;padding-bottom:16px;">
            <div style="border-left:2px solid #C9A84C;padding-left:12px;">
              <div style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;font-weight:600;
                          color:#fff;margin-bottom:5px;">Property Development &amp; Strategic Sales</div>
              <p style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;color:#9A8C7A;
                        line-height:1.65;margin:0;">
                We manage everything from land acquisition and project feasibility to the construction of modern residential and commercial complexes.
              </p>
            </div>
          </td>
          <td width="50%" style="vertical-align:top;padding-left:14px;padding-bottom:16px;">
            <div style="border-left:2px solid #C9A84C;padding-left:12px;">
              <div style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;font-weight:600;
                          color:#fff;margin-bottom:5px;">Property Leasing &amp; Asset Management</div>
              <p style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;color:#9A8C7A;
                        line-height:1.65;margin:0;">
                We specialise in the curation of premium rental portfolios, including furnished apartments and executive stays.
              </p>
            </div>
          </td>
        </tr>
        <tr>
          <td width="50%" style="vertical-align:top;padding-right:14px;">
            <div style="border-left:2px solid #C9A84C;padding-left:12px;">
              <div style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;font-weight:600;
                          color:#fff;margin-bottom:5px;">Operational Excellence</div>
              <p style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;color:#9A8C7A;
                        line-height:1.65;margin:0;">
                Our services include rigorous tenant screening, lease administration, and proactive maintenance to preserve long-term asset value.
              </p>
            </div>
          </td>
          <td width="50%" style="vertical-align:top;padding-left:14px;">
            <div style="border-left:2px solid #C9A84C;padding-left:12px;">
              <div style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;font-weight:600;
                          color:#fff;margin-bottom:5px;">Hospitality Services</div>
              <p style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;color:#9A8C7A;
                        line-height:1.65;margin:0;">
                We provide concierge-level support for short-term rentals and guest services.
              </p>
            </div>
          </td>
        </tr>
      </table>
    </div>
  </div>
</td>
</tr>

<tr>
<td style="background:#FEFCF7;padding:14px 48px 44px;">
  <div style="background:#1A1208;border-radius:10px;overflow:hidden;">
    <img src="${PROC_IMG}"
         alt="Procurement &amp; Supply Solutions"
         style="width:100%;height:220px;object-fit:cover;object-position:top;display:block;opacity:0.75;">
    <div style="padding:28px 28px 24px;">
      <div style="font-size:9px;font-weight:600;letter-spacing:3px;color:#C9A84C;
                  text-transform:uppercase;margin-bottom:8px;">III</div>
      <div style="font-family:'Playfair Display',serif;font-size:20px;color:#fff;
                  font-weight:700;margin-bottom:8px;">Procurement &amp; Supply Solutions</div>
      <p style="font-family:'DM Sans',Arial,sans-serif;font-size:13px;color:#9A8C7A;
                line-height:1.7;margin:0 0 22px;">
        Streamlining Global Sourcing with Precision and Reliability &mdash; we act as your dedicated sourcing partner, simplifying complex supply chains to deliver high-quality materials and equipment at competitive prices.
      </p>
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td width="50%" style="vertical-align:top;padding-right:14px;padding-bottom:16px;">
            <div style="border-left:2px solid #C9A84C;padding-left:12px;">
              <div style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;font-weight:600;
                          color:#fff;margin-bottom:5px;">Strategic Sourcing &amp; Cost Efficiency</div>
              <p style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;color:#9A8C7A;
                        line-height:1.65;margin:0;">
                Leverage our extensive network to secure the best suppliers and negotiate competitive pricing, reducing your operational costs.
              </p>
            </div>
          </td>
          <td width="50%" style="vertical-align:top;padding-left:14px;padding-bottom:16px;">
            <div style="border-left:2px solid #C9A84C;padding-left:12px;">
              <div style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;font-weight:600;
                          color:#fff;margin-bottom:5px;">Quality &amp; Reliability</div>
              <p style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;color:#9A8C7A;
                        line-height:1.65;margin:0;">
                We prioritise stringent quality assurance and coordinate complex logistics to ensure every item is delivered on time and to specification.
              </p>
            </div>
          </td>
        </tr>
      </table>
      <div style="border-left:2px solid #C9A84C;padding-left:12px;margin-bottom:0;">
        <div style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;font-weight:600;
                    color:#fff;margin-bottom:10px;">Diverse Sourcing Capabilities</div>
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td width="50%" style="vertical-align:top;padding-right:14px;padding-bottom:10px;">
              <div style="background:#2E2518;border-radius:6px;padding:12px 14px;">
                <div style="font-family:'DM Sans',Arial,sans-serif;font-size:11px;font-weight:600;
                            color:#C9A84C;margin-bottom:4px;">Industrial &amp; Commercial</div>
                <p style="font-family:'DM Sans',Arial,sans-serif;font-size:11px;color:#9A8C7A;
                          line-height:1.6;margin:0;">
                  Machinery, specialised tools, and safety equipment (PPE).
                </p>
              </div>
            </td>
            <td width="50%" style="vertical-align:top;padding-left:14px;padding-bottom:10px;">
              <div style="background:#2E2518;border-radius:6px;padding:12px 14px;">
                <div style="font-family:'DM Sans',Arial,sans-serif;font-size:11px;font-weight:600;
                            color:#C9A84C;margin-bottom:4px;">Construction Materials</div>
                <p style="font-family:'DM Sans',Arial,sans-serif;font-size:11px;color:#9A8C7A;
                          line-height:1.6;margin:0;">
                  High-grade cement, steel, roofing, and electrical fittings.
                </p>
              </div>
            </td>
          </tr>
          <tr>
            <td width="50%" style="vertical-align:top;padding-right:14px;">
              <div style="background:#2E2518;border-radius:6px;padding:12px 14px;">
                <div style="font-family:'DM Sans',Arial,sans-serif;font-size:11px;font-weight:600;
                            color:#C9A84C;margin-bottom:4px;">Bulk Commodities</div>
                <p style="font-family:'DM Sans',Arial,sans-serif;font-size:11px;color:#9A8C7A;
                          line-height:1.6;margin:0;">
                  Industrial and edible salt, and diverse raw materials for manufacturing.
                </p>
              </div>
            </td>
            <td width="50%" style="vertical-align:top;padding-left:14px;">
              <div style="background:#2E2518;border-radius:6px;padding:12px 14px;">
                <div style="font-family:'DM Sans',Arial,sans-serif;font-size:11px;font-weight:600;
                            color:#C9A84C;margin-bottom:4px;">Household &amp; Specialised Items</div>
                <p style="font-family:'DM Sans',Arial,sans-serif;font-size:11px;color:#9A8C7A;
                          line-height:1.6;margin:0;">
                  Premium appliances, hard-to-find components, and custom-order products.
                </p>
              </div>
            </td>
          </tr>
        </table>
      </div>
    </div>
  </div>
</td>
</tr>

<tr>
<td style="background:#C9A84C;padding:28px 48px;">
  <div style="text-align:center;">
    <div style="font-family:'Playfair Display',Georgia,serif;font-size:22px;font-weight:700;
                color:#1A1208;line-height:1.4;letter-spacing:0.5px;">
      Building Foundations. &nbsp; Branding Futures. &nbsp; Connecting Markets.
    </div>
  </div>
</td>
</tr>

<tr>
<td style="background:#1A1208;padding:52px 48px;">
  <div style="font-size:10px;font-weight:600;letter-spacing:4px;color:#C9A84C;
              text-transform:uppercase;margin-bottom:12px;">Our Approach</div>
  <div style="font-family:'Playfair Display',Georgia,serif;font-size:28px;font-weight:700;
              color:#fff;line-height:1.2;margin-bottom:32px;">
    A Structured Process,<br>Guaranteed Results
  </div>

  <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
    <tr>
      <td width="42" style="vertical-align:top;padding-right:16px;">
        <div style="width:38px;height:38px;background:#C9A84C;border-radius:50%;
                    text-align:center;line-height:38px;font-family:'Playfair Display',serif;
                    font-size:16px;color:#1A1208;font-weight:700;">1</div>
      </td>
      <td style="vertical-align:top;">
        <div style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;font-weight:600;
                    color:#fff;margin-bottom:4px;">Consultancy Work</div>
        <p style="font-family:'DM Sans',Arial,sans-serif;font-size:13px;color:#9A8C7A;
                  line-height:1.7;margin:0;">
          We meet to assess your needs, agree on budget and timelines, carry out research,
          then present a tailored implementation plan.
        </p>
      </td>
    </tr>
  </table>

  <div style="border-top:1px solid #2E2518;margin:0 0 20px;"></div>

  <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
    <tr>
      <td width="42" style="vertical-align:top;padding-right:16px;">
        <div style="width:38px;height:38px;background:#C9A84C;border-radius:50%;
                    text-align:center;line-height:38px;font-family:'Playfair Display',serif;
                    font-size:16px;color:#1A1208;font-weight:700;">2</div>
      </td>
      <td style="vertical-align:top;">
        <div style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;font-weight:600;
                    color:#fff;margin-bottom:4px;">Concept &amp; Campaign</div>
        <p style="font-family:'DM Sans',Arial,sans-serif;font-size:13px;color:#9A8C7A;
                  line-height:1.7;margin:0;">
          We develop creative concepts, layouts, PR interventions and media placements
          targeted to your audience.
        </p>
      </td>
    </tr>
  </table>

  <div style="border-top:1px solid #2E2518;margin:0 0 20px;"></div>

  <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
    <tr>
      <td width="42" style="vertical-align:top;padding-right:16px;">
        <div style="width:38px;height:38px;background:#C9A84C;border-radius:50%;
                    text-align:center;line-height:38px;font-family:'Playfair Display',serif;
                    font-size:16px;color:#1A1208;font-weight:700;">3</div>
      </td>
      <td style="vertical-align:top;">
        <div style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;font-weight:600;
                    color:#fff;margin-bottom:4px;">Implementation &amp; Monitoring</div>
        <p style="font-family:'DM Sans',Arial,sans-serif;font-size:13px;color:#9A8C7A;
                  line-height:1.7;margin:0;">
          We execute and monitor all activities with precision, then present a full
          performance report for evaluation.
        </p>
      </td>
    </tr>
  </table>

  <div style="border-top:1px solid #2E2518;margin:0 0 20px;"></div>

  <div style="background:#C9A84C;border-radius:8px;padding:18px 22px;margin-top:8px;">
    <div style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;font-weight:600;
                letter-spacing:2px;color:#1A1208;text-transform:uppercase;margin-bottom:6px;">
      Flexible Payment Options
    </div>
    <div style="font-family:'DM Sans',Arial,sans-serif;font-size:13px;color:#1A1208;line-height:1.7;">
      <strong>Pay Per Project</strong> &mdash; pay individually for each task or campaign &nbsp;|&nbsp;
      <strong>Retainer Package</strong> &mdash; flat monthly or quarterly fee covering Creative, Marketing,
      Media/PR, or our full <em>General Retainer</em> for all-inclusive service with no extra charges.
    </div>
  </div>
</td>
</tr>

<tr>
<td style="background:#FEFCF7;padding:52px 48px;">
  <div style="font-size:10px;font-weight:600;letter-spacing:4px;color:#C9A84C;
              text-transform:uppercase;margin-bottom:12px;">Client Testimonials</div>
  <div style="font-family:'Playfair Display',Georgia,serif;font-size:28px;font-weight:700;
              color:#1A1208;margin-bottom:32px;">Words from Those We've Served</div>

  <div style="background:#fff;border-left:4px solid #C9A84C;border-radius:0 8px 8px 0;
              padding:22px 24px;margin-bottom:18px;box-shadow:0 2px 12px rgba(0,0,0,0.05);">
    <p style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;color:#4A4036;
              line-height:1.8;margin:0 0 14px;font-style:italic;">
      &ldquo;Despite our tight deadlines, we could still count on their creativity and delivery
      which met our demands and the evolving market of our organization.&rdquo;
    </p>
    <div style="font-size:12px;font-weight:600;color:#1A1208;letter-spacing:1px;">
      Suleiman Habuba, Media Director
    </div>
    <div style="font-size:11px;color:#9A8C7A;margin-top:2px;">
      Confederation of African Football (CAF)
    </div>
  </div>

  <div style="background:#fff;border-left:4px solid #C9A84C;border-radius:0 8px 8px 0;
              padding:22px 24px;margin-bottom:18px;box-shadow:0 2px 12px rgba(0,0,0,0.05);">
    <p style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;color:#4A4036;
              line-height:1.8;margin:0 0 14px;font-style:italic;">
      &ldquo;If anyone knows BRANDING, this is the place to go for a good image and awesome
      communicative artworks. Thanks so much for my design.&rdquo;
    </p>
    <div style="font-size:12px;font-weight:600;color:#1A1208;letter-spacing:1px;">Katherine</div>
    <div style="font-size:11px;color:#9A8C7A;margin-top:2px;">Montessori Training Center</div>
  </div>

  <div style="background:#fff;border-left:4px solid #C9A84C;border-radius:0 8px 8px 0;
              padding:22px 24px;box-shadow:0 2px 12px rgba(0,0,0,0.05);">
    <p style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;color:#4A4036;
              line-height:1.8;margin:0 0 14px;font-style:italic;">
      &ldquo;It is as if the company knew my needs even before I could tell them! They have the
      ability to work within your budget and produce with topmost quality.&rdquo;
    </p>
    <div style="font-size:12px;font-weight:600;color:#1A1208;letter-spacing:1px;">
      Clara Pinkrah-Sam, CEO
    </div>
    <div style="font-size:11px;color:#9A8C7A;margin-top:2px;">Claturally Natural Hair</div>
  </div>
</td>
</tr>

<tr>
  <td style="background:#1A1208;padding:40px 48px;text-align:center;">
    <div style="font-size:10px;font-weight:600;letter-spacing:4px;color:#C9A84C;
                text-transform:uppercase;margin-bottom:20px;font-family:'DM Sans',Arial,sans-serif;">
      Brands We've Worked With
    </div>
    <img src="${BRANDS_IMG}"
         alt="Brands We've Worked With"
         style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;border-radius:8px;">
  </td>
</tr>

<tr>
<td style="padding:0;">
  <div style="position:relative;">
    <img src="${CTA_BG}"
         alt="Ready to grow"
         style="width:100%;height:360px;object-fit:cover;object-position:top;display:block;filter:brightness(0.35);">
    <table width="100%" cellpadding="0" cellspacing="0"
           style="position:absolute;top:0;left:0;height:360px;">
      <tr>
        <td style="text-align:center;vertical-align:middle;padding:40px;">
          <div style="font-family:'Playfair Display',Georgia,serif;font-size:32px;font-weight:900;
                      color:#fff;margin-bottom:10px;line-height:1.2;">
            ${v.ctaHeading || ''}
          </div>
          <div style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;color:#D8CCBA;
                      margin-bottom:28px;">
            ${v.ctaSubtext || ''}
          </div>
          <a href="mailto:smic360ltd@gmail.com"
             style="display:inline-block;background:#C9A84C;color:#1A1208;font-weight:700;
                    font-size:13px;text-decoration:none;padding:14px 32px;border-radius:8px;
                    letter-spacing:1.5px;font-family:'DM Sans',Arial,sans-serif;margin-right:10px;">
            EMAIL US NOW
          </a>
          <a href="tel:+233203361155"
             style="display:inline-block;background:transparent;color:#C9A84C;font-weight:700;
                    font-size:13px;text-decoration:none;padding:13px 28px;border-radius:8px;
                    letter-spacing:1.5px;border:2px solid #C9A84C;font-family:'DM Sans',Arial,sans-serif;">
            CALL US
          </a>
        </td>
      </tr>
    </table>
  </div>
</td>
</tr>

<tr>
<td style="background:#0E0B06;padding:40px 48px 28px;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td width="50%" style="vertical-align:top;padding-right:24px;">
        <div style="margin-bottom:10px;">
          <img src="${LOGO_CLOUD}"
               alt="SMIC360 Logo"
               style="width:48px;height:48px;object-fit:contain;border-radius:6px;display:inline-block;vertical-align:middle;margin-right:10px;">
          <span style="font-family:'Playfair Display',Georgia,serif;font-size:26px;font-weight:900;
                      color:#fff;letter-spacing:-0.5px;vertical-align:middle;">
            SMIC<span style="color:#C9A84C;">360</span> <span style="font-size:14px;color:#C9A84C;font-weight:400;letter-spacing:1px;">LIMITED</span>
          </span>
        </div>
        <div style="font-size:10px;letter-spacing:3px;color:#6B5F51;text-transform:uppercase;
                    margin-bottom:22px;">Advertising &middot; Branding &middot; Marketing</div>
        <div style="font-family:'DM Sans',Arial,sans-serif;font-size:13px;color:#9A8C7A;
                    line-height:1.9;">
          1st Floor, Verostina House<br>
          Opp. DSTV Office, Comm. 18<br>
          Off Spintex Road, Accra, Ghana
        </div>
      </td>
      <td width="50%" style="vertical-align:top;padding-left:24px;border-left:1px solid #2E2518;">
        <div style="font-size:10px;font-weight:600;letter-spacing:3px;color:#C9A84C;
                    text-transform:uppercase;margin-bottom:16px;">Get In Touch</div>
        <table cellpadding="0" cellspacing="0" style="margin-bottom:10px;">
          <tr>
            <td style="width:20px;vertical-align:top;">
              <span style="color:#C9A84C;font-size:14px;">&#128222;</span>
            </td>
            <td style="padding-left:8px;">
              <a href="tel:+233203361155"
                 style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;color:#fff;
                        text-decoration:none;font-weight:500;">020 336 1155</a>
            </td>
          </tr>
        </table>
        <table cellpadding="0" cellspacing="0" style="margin-bottom:10px;">
          <tr>
            <td style="width:20px;vertical-align:top;">
              <span style="color:#C9A84C;font-size:14px;">&#128222;</span>
            </td>
            <td style="padding-left:8px;">
              <a href="tel:+233541665108"
                 style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;color:#fff;
                        text-decoration:none;font-weight:500;">054 166 5108</a>
            </td>
          </tr>
        </table>
        <table cellpadding="0" cellspacing="0" style="margin-bottom:10px;">
          <tr>
            <td style="width:20px;vertical-align:top;">
              <span style="color:#C9A84C;font-size:14px;">&#9993;</span>
            </td>
            <td style="padding-left:8px;">
              <a href="mailto:smic360ltd@gmail.com"
                 style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;color:#C9A84C;
                        text-decoration:none;font-weight:500;">smic360ltd@gmail.com</a>
            </td>
          </tr>
        </table>
        <table cellpadding="0" cellspacing="0" style="margin-bottom:18px;">
          <tr>
            <td style="width:20px;vertical-align:top;">
              <span style="color:#C9A84C;font-size:14px;">&#127760;</span>
            </td>
            <td style="padding-left:8px;">
              <a href="http://www.smic360.com"
                 style="font-family:'DM Sans',Arial,sans-serif;font-size:14px;color:#C9A84C;
                        text-decoration:none;font-weight:500;">www.smic360.com</a>
            </td>
          </tr>
        </table>
        <div style="font-family:'DM Sans',Arial,sans-serif;font-size:12px;color:#6B5F51;">
          <span style="color:#C9A84C;">f</span> @smic360limited &nbsp;&middot;&nbsp;
          <span style="color:#C9A84C;">&#9673;</span> smic360_limited
        </div>
      </td>
    </tr>
  </table>
</td>
</tr>

<tr>
<td style="background:#080603;padding:16px 48px;border-radius:0 0 12px 12px;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td style="font-family:'DM Sans',Arial,sans-serif;font-size:11px;color:#3D3228;">
        &copy; 2026 SMIC360 Limited. All rights reserved. Accra, Ghana.
      </td>
      <td align="right" style="font-family:'DM Sans',Arial,sans-serif;font-size:11px;color:#3D3228;">
        <a href="#" style="color:#3D3228;text-decoration:none;">Unsubscribe</a>
      </td>
    </tr>
  </table>
</td>
</tr>

</table>
</td></tr>
</table>

</body>
</html>`;
}
