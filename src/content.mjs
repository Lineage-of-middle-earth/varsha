// All site copy and data lives here. Page templates in src/pages.mjs read from it.
// Edit text here, then run `node build.mjs` to regenerate the HTML.

export const contact = {
  name: 'Varsha Impex',
  email: 'varshaimpex2@gmail.com',
  phone: '+91 9828013230',
  phoneHref: 'tel:+919828013230',
  whatsappNumber: '919828013230',
  whatsapp: 'https://wa.me/919828013230',
  gst: '08AAYPJ9795R1ZZ',
  address: '158, Vivek Vihar, Opp. Dainik Bhaskar, Jaipur - 302015, Rajasthan, India',
  hours: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
  postalAddress: {
    streetAddress: '158, Vivek Vihar, Opp. Dainik Bhaskar',
    addressLocality: 'Jaipur',
    addressRegion: 'Rajasthan',
    postalCode: '302015',
    addressCountry: 'IN'
  }
};

// Main navigation: [label, slug]. The home page has the slug 'home'.
export const mainNav = [
  ['Collections', 'collections'],
  ['Manufacturing', 'manufacturing'],
  ['About', 'about'],
  ['Contact', 'contact']
];

// Large photographs in /assets: key → [filename, alt text].
export const images = {
  silver: ['silver-collection.jpg', 'A collection of silver and vermeil jewellery on pale marble'],
  hero: ['hero-jewellery.jpg', 'Silver rings and pendants set with coloured stones on a slab of dark rock'],
  craft: ['craftsmanship-oem.jpg', 'A jeweller setting a green gemstone into a silver mount'],
  founder: ['alok-bardar.webp', 'Alok Bardar, founder of Varsha Impex, seated on a carved gilt chair']
};

// Home page hero carousel. The first slide supplies the headline and buttons.
export const slides = [
  {
    label: 'Handcrafted in Jaipur, India',
    title: '925 silver jewellery,',
    italic: 'built for your brand.',
    copy: 'Source ready-to-ship or custom-manufactured sterling silver jewellery set with natural gemstones for retail and export.',
    image: 'hero',
    caption: 'Gemstone rings & pendants',
    detail: '925 sterling silver',
    primary: ['Browse collections', '/collections'],
    secondary: ['Start a custom order', '/contact?type=Custom+manufacturing']
  },
  {
    label: 'Private-label manufacturing',
    title: 'Your design,',
    italic: 'in silver.',
    copy: 'Bring a sketch or choose a wholesale design. Work through stone selection, sampling and finish with our Jaipur team.',
    image: 'craft',
    caption: 'Stone setting at the bench',
    detail: 'Manufacturing',
    primary: ['See the process', '/manufacturing'],
    secondary: ['Discuss your design', '/contact?type=Custom+manufacturing']
  }
];

// Strip under the hero: [icon, text].
export const materials = [
  ['diamond', '925 sterling silver'],
  ['diamond', 'Calibrated gemstones'],
  ['language', 'Domestic & export supply']
];

// "Crafted your way" cards: [slug of assets/cap-<slug>.webp, title, alt text, caption].
export const capabilities = [
  ['cast', 'Cast jewellery', 'A sculptural silver signet ring', 'A single cast form gives a signet its broad face and rounded shoulders.'],
  ['handmade', 'Handmade', 'Hand-formed silver wire drops', 'Bent wire creates open shapes with subtle differences between pieces.'],
  ['beaded', 'Beaded', 'A strand of green and pink gemstone beads', 'Bead size, colour and spacing set the rhythm of a strand.'],
  ['texture', 'Texture', 'Hammered silver disc earrings', 'Hammer marks break up reflections across a silver surface.'],
  ['tube', 'Tube', 'A pair of rounded tubular hoops', 'Hollow tubing gives a hoop a bold profile with less weight.'],
  ['vermeil', 'Vermeil jewellery', 'A gold-coloured pendant on a fine chain', 'Gold over sterling silver brings warmth to a pendant or chain.'],
  ['gold-silver', 'Gold & silver', 'Interlocking gold- and silver-coloured bands', 'Contrasting metals define the two bands of a mixed-metal design.']
];

// About page: the family story and the visit banner under it.
export const story = {
  paragraphs: [
    'Varsha Impex was founded in Jaipur in 1998 by Alok Bardar.',
    'Gemstones were part of the family long before that. Alok’s grandfather was a gem cutter, and that grounding in stones still shapes how we choose, cut and set them today.',
    'Every buyer deals directly with the family, from the first sample to the final shipment.'
  ],
  // [headline, caption]
  facts: [
    ['1998', 'Founded in Jaipur by Alok Bardar'],
    ['Gem cutting', 'Where the family began in the trade'],
    ['925 silver', 'Made in our own Jaipur workshop']
  ]
};

export const visit = {
  copy: 'Meet the family, see work at the bench and handle samples before you order. Get in touch and we will arrange a time that suits you.'
};

// Product categories. `home` is the photo on the home page card, `page` the one on /collections:
// [filename, alt text, optional CSS class].
export const collections = [
  {
    name: 'Rings', sub: 'Solitaire, signet & stacking',
    copy: 'Stone-set silhouettes, bezel settings and plain silver bands.',
    home: ['cap-cast.webp', 'A sculptural silver signet ring'],
    page: ['cap-cast.webp', 'Polished silver signet ring']
  },
  {
    name: 'Earrings', sub: 'Studs, hoops & drops',
    copy: 'Matched stones, everyday studs and longer drop profiles.',
    home: ['cap-handmade.webp', 'Hand-formed silver wire drops'],
    page: ['cap-handmade.webp', 'Silver wire drop earrings']
  },
  {
    name: 'Necklaces', sub: 'Pendants, chains & layers',
    copy: 'Centre-stone pendants and chains for individual or coordinated lines.',
    home: ['cap-beaded.webp', 'A strand of green and pink gemstone beads'],
    page: ['silver-collection.jpg', 'Silver pendant and chain']
  },
  {
    name: 'Bracelets', sub: 'Bangles, cuffs & chains',
    copy: 'Open cuffs, rigid bangles and linked silver styles.',
    home: ['silver-collection.jpg', 'A broad sterling silver cuff', 'zoom-cuff'],
    page: ['silver-collection.jpg', 'Broad sterling silver cuff']
  },
  {
    name: 'Vermeil', sub: 'Gold-finished silver',
    copy: 'Discuss gold tone, plating specification and the underlying silver design.',
    home: ['cap-vermeil.webp', 'A gold-coloured pendant on a fine chain'],
    page: ['cap-vermeil.webp', 'Gold-toned pendant on a fine chain']
  },
  {
    name: 'Sets', sub: 'Coordinated jewellery',
    copy: 'Build matching earrings, pendants and rings around a shared stone or motif.',
    home: ['silver-collection.jpg', 'Ring, earrings, pendant and cuff arranged together'],
    page: ['silver-collection.jpg', 'Ring, earrings, pendant and cuff arranged together']
  }
];

// Options in the enquiry form's "Enquiry type" menu. Links can preselect one with ?type=.
export const enquiryTypes = ['Catalogue request', '925 silver jewellery', 'Custom manufacturing', 'Sample request'];

// Manufacturing page: the five production stages.
export const steps = [
  ['Design & CAD', 'Define dimensions, metal weight, setting and finish from your drawings or a catalogue reference.'],
  ['Model & casting', 'Review the model and sampling requirements before moving into silver casting.'],
  ['Cutting & setting', 'Match stones to the approved size, cut and colour, then fit them to the mount.'],
  ['Polish & finish', 'Specify natural silver, rhodium, gold vermeil, rose gold or an oxidised finish.'],
  ['Check & dispatch', 'Agree on inspection criteria, packaging, documentation and shipping arrangements.']
];

// Manufacturing page: finish cards [tag, title, copy].
export const finishes = [
  ['01 · Mirror Polish', 'Natural 925 Silver', 'High-lustre hand-buffed sterling silver with nickel-free alloy consistency.'],
  ['02 · Protective', 'Anti-Tarnish Rhodium', 'Bright cool-white rhodium electroplating built for everyday fine retail lines.'],
  ['03 · Demi-Fine', '18K / 22K Gold Vermeil', 'Thick micron gold layer bonded over 925 sterling silver with e-coat seal.'],
  ['04 · Artisanal', 'Oxidized Heritage', 'Hand-antiqued recesses paired with brushed silver highlights for textured lines.']
];

// Manufacturing page: OEM and ODM cards.
export const services = [
  {
    tag: 'OEM · Custom manufacturing', title: 'Start with', italic: 'a sketch.',
    copy: 'Share a drawing, 3D CAD file, or reference with your intended metal, stone calibration, and finish.',
    specs: [
      ['Input', 'Sketches, moodboards or .STL / .3DM CAD'],
      ['Exclusivity', 'Client moulds kept confidential under NDA'],
      ['Branding', '925 purity mark + custom brand stamping']
    ],
    cta: ['Discuss a custom design', 'Custom manufacturing']
  },
  {
    tag: 'ODM · Wholesale collections', title: 'Start with', italic: 'a collection.',
    copy: 'Select an existing wholesale silhouette and tailor stone choices, micron plating, stamping, and packaging.',
    specs: [
      ['Input', 'Ready Varsha Impex 925 line sheets'],
      ['Turnaround', 'Faster sampling with existing silver moulds'],
      ['Customisation', 'Stone swaps, plating tone & size runs']
    ],
    cta: ['Request the catalogue', 'Catalogue request']
  }
];

// <meta name="description"> for each page. Policy pages use their lead text.
export const descriptions = {
  home: slides[0].copy,
  collections: 'Wholesale 925 silver rings, earrings, necklaces, bracelets and sets.',
  manufacturing: 'Custom OEM and ODM sterling silver jewellery manufacturing in Jaipur.',
  about: 'Meet the Jaipur wholesale jewellery and gemstone supplier.',
  contact: 'Request a wholesale catalogue, sample or custom manufacturing quote.',
  policies: 'Corporate policies, RJC alignment, AML/CFT, Human Rights, Grievance Mechanism, Supply Chain Policy and Certifications for Varsha Impex, Jaipur.'
};

// Legal section navigation: [label, slug]. Every slug except 'policies' has an entry in legalPolicies.
export const legalNav = [
  ['Policies', 'policies'],
  ['RJC Compliance Policy', 'rjc-compliance-policy'],
  ['Best Endeavours for RJC', 'best-endeavours-for-rjc'],
  ['AML & CFT Policy', 'aml-cft-policy'],
  ['Grievance Policy & Mechanism', 'grievance-policy'],
  ['Human Rights Policy', 'human-rights-policy'],
  ['Supply Chain Policy', 'supply-chain-policy'],
  ['Certifications', 'certifications']
];

export const legalPolicies = {
  'rjc-compliance-policy': {
    eyebrow: 'Legal & Compliance',
    title: 'RJC Compliance',
    italic: 'Policy.',
    lead: 'Varsha Impex aligns its 925 sterling silver manufacturing and gemstone sourcing operations in Jaipur with the Responsible Jewellery Council (RJC) Code of Practices.',
    meta: 'Effective: Trade Operations · Scope: Jaipur Manufacturing, Sourcing & B2B Export',
    sections: [
      ['1. Policy Commitment', [
        'Varsha Impex is committed to conducting business ethically, transparently, and responsibly across all stages of 925 sterling silver jewellery manufacturing, precious and semi-precious gemstone cutting, setting, and wholesale distribution.',
        'Our internal governance framework is modelled on the principles of the Responsible Jewellery Council (RJC) Code of Practices, covering business ethics, human rights, labour welfare, occupational health and safety, environmental stewardship, and responsible supply chain due diligence.'
      ]],
      ['2. Scope of Application', [
        'This policy applies to all Varsha Impex workshops, administrative teams, artisans, and sourcing functions operating from 158, Vivek Vihar, Opp. Dainik Bhaskar, Jaipur - 302015, as well as our expectations for upstream metal refiners, gemstone suppliers, and sub-contractors.'
      ]],
      ['3. Core Pillars of Alignment', [
        'Ethical Business Conduct: Zero tolerance for bribery, corruption, facilitation payments, or deceptive origin/purity claims.',
        'Labour & Workplace Standards: Fair wages, lawful working hours, safe ventilation and tooling at jeweller benches, and zero child or forced labour.',
        'Product Integrity: Accurate 925 sterling silver alloy composition and honest disclosure of gemstone identity and treatments.',
        'Environmental Care: Responsible handling of casting compounds, polishing media, plating solutions, and workshop water.'
      ]],
      ['4. Review & Oversight', [
        'Management conducts periodic annual reviews of internal compliance records, supplier KYC documentation, and workplace safety checklists. Questions or compliance inquiries may be directed to our Jaipur trade office at varshaimpex2@gmail.com or +91 9828013230.'
      ]]
    ]
  },
  'best-endeavours-for-rjc': {
    eyebrow: 'Responsible Practice',
    title: 'Best Endeavours',
    italic: 'for RJC.',
    lead: 'Our continuous-improvement pledge to uphold ethical conduct, safe artisan workspaces, lawful employment, and responsible environmental practices.',
    meta: 'Applies to: Management, Workshop Artisans & Supply Partners',
    sections: [
      ['1. Integrity & Anti-Bribery', [
        'Varsha Impex strictly prohibits offering, promising, giving, or accepting bribes, kickbacks, or improper facilitation payments in any domestic or international B2B transaction. All commercial pricing, invoicing, and customs declarations are recorded accurately under GSTIN 08AAYPJ9795R1ZZ.'
      ]],
      ['2. Safe, Respectful & Non-Discriminatory Workplace', [
        'We endeavour to maintain clean, well-lit, ventilated workspaces equipped with appropriate protective gear for stone cutting, soldering, casting, and polishing.',
        'Every employee and craftsperson is treated with dignity and respect. Hiring, compensation, and advancement are based solely on skill and merit, free from discrimination based on gender, religion, caste, age, or background.'
      ]],
      ['3. Compliance with Employment & Statutory Laws', [
        'Varsha Impex adheres to applicable Indian national and Rajasthan state labour regulations regarding minimum age, working hours, overtime compensation, and workplace welfare.'
      ]],
      ['4. Hazardous Substances & Environmental Responsibility', [
        'Polishing residues, plating baths, and chemical agents used in jewellery finishing are stored, handled, and disposed of responsibly in accordance with applicable pollution control norms, while recovering precious metal dust and scrap wherever possible.'
      ]],
      ['5. Extending Standards to Suppliers', [
        'We actively encourage our silver refiners, rough gemstone dealers, and packaging vendors to adopt equivalent ethical, safety, and anti-corruption practices.'
      ]]
    ]
  },
  'aml-cft-policy': {
    eyebrow: 'Financial Integrity',
    title: 'AML & CFT',
    italic: 'Policy.',
    lead: 'Anti-Money Laundering (AML) and Combating the Financing of Terrorism (CFT) controls governing all wholesale bullion, silver, and gemstone trade.',
    meta: 'Compliance Standard: KYC, Transaction Monitoring & 5-Year Record Retention',
    sections: [
      ['1. Purpose & Commitment', [
        'Precious metals and high-value gemstones require strict financial transparency. Varsha Impex enforces internal Anti-Money Laundering (AML) and Combating the Financing of Terrorism (CFT) safeguards to prevent our trade channels from being misused for illicit finance, tax evasion, or sanctioned activity.'
      ]],
      ['2. Know Your Customer (KYC) & Counterparty Verification', [
        'Before establishing recurring wholesale, OEM/ODM, or bulk gemstone supply relationships, Varsha Impex verifies counterparty identity using valid business registration details—such as GSTIN, IEC, corporate tax IDs, registered trade addresses, and authorised signatory details.'
      ]],
      ['3. Transaction Transparency & Payment Controls', [
        'Commercial settlements are routed through traceable banking channels (NEFT, RTGS, IMPS, international wire transfer / TT, or formal commercial instruments) accompanied by GST-compliant invoices and packing lists.',
        'Large or structured anonymous cash transactions are prohibited. Orders exhibiting unusual payment routing, third-party payer anomalies, or reluctance to provide business KYC are escalated for management review and declined where unexplained.'
      ]],
      ['4. Record Retention & Staff Awareness', [
        'KYC records, commercial invoices, export documents, and payment confirmations are retained securely for a minimum of five (5) years. Staff handling B2B orders and accounts are trained to identify red flags and report concerns immediately to varshaimpex2@gmail.com.'
      ]]
    ]
  },
  'grievance-policy': {
    eyebrow: 'Accountability',
    title: 'Grievance Policy',
    italic: '& Mechanism.',
    lead: 'A clear, confidential channel for artisans, employees, suppliers, B2B buyers, and external stakeholders to voice concerns without fear of retaliation.',
    meta: 'Confidential Reporting · Zero Retaliation · Jaipur Trade Office',
    sections: [
      ['1. Right to Raise Concerns', [
        'Varsha Impex encourages any employee, craftsperson, vendor, customer, or community stakeholder to report concerns relating to workplace conditions, human rights, supply chain provenance, product integrity, discrimination, or AML/CFT compliance.'
      ]],
      ['2. Reporting Channels', [
        'Email: varshaimpex2@gmail.com (Subject: Confidential Compliance / Grievance)',
        'Phone / Direct Desk: +91 9828013230 (Monday to Saturday, 10:00 AM – 7:00 PM IST)',
        'Written / In-Person: Management Desk, Varsha Impex, 158, Vivek Vihar, Opp. Dainik Bhaskar, Jaipur - 302015, Rajasthan, India.'
      ]],
      ['3. Investigation & Resolution Process', [
        'Acknowledgement: All written or logged grievances are acknowledged within five (5) working days.',
        'Impartial Review: Management reviews facts confidentially, interviews relevant parties where appropriate, and documents corrective actions.',
        'Closure & Follow-Up: Reasonable remediation steps are communicated to the complainant and tracked to prevent recurrence.'
      ]],
      ['4. Non-Retaliation Guarantee', [
        'No individual raising a concern in good faith will face dismissal, demotion, harassment, or commercial penalty. Confidentiality of the reporter is protected to the fullest extent permitted by law.'
      ]]
    ]
  },
  'human-rights-policy': {
    eyebrow: 'People & Craft',
    title: 'Human Rights',
    italic: 'Policy.',
    lead: 'Respecting the dignity, safety, and fundamental rights of every artisan, employee, and partner across our Jaipur workshop and supply chain.',
    meta: 'Aligned with: UN Guiding Principles (UNGPs) & ILO Fundamental Conventions',
    sections: [
      ['1. Foundational Commitment', [
        'Varsha Impex respects internationally recognised human rights as articulated in the Universal Declaration of Human Rights, the UN Guiding Principles on Business and Human Rights (UNGPs), and International Labour Organization (ILO) core conventions.'
      ]],
      ['2. Prohibition of Child & Forced Labour', [
        'We strictly prohibit child labour across all operations and require age verification prior to engagement. Forced, bonded, indentured, or involuntary prison labour, as well as any form of human trafficking or retention of identity documents, is strictly forbidden.'
      ]],
      ['3. Fair Compensation, Hours & Safe Working Conditions', [
        'Workers receive fair, timely wages meeting or exceeding statutory requirements, clear rest breaks, and lawful working hour limits.',
        'Workshop stations are maintained for ergonomic comfort, fire safety, clean drinking water, first-aid readiness, and protective equipment for grinding, polishing, and setting tasks.'
      ]],
      ['4. Non-Discrimination, Harassment-Free Culture & Association', [
        'We uphold a respectful, harassment-free environment with equal opportunity regardless of gender, ethnicity, religion, or social origin, and respect lawful freedom of association.'
      ]],
      ['5. Due Diligence & Remedy', [
        'Where any adverse human rights risk or impact is identified in our operations or supply chain, we take prompt corrective action and provide open access to our Grievance Mechanism.'
      ]]
    ]
  },
  'supply-chain-policy': {
    eyebrow: 'Responsible Sourcing',
    title: 'Supply Chain',
    italic: 'Policy.',
    lead: 'OECD-aligned due diligence for ethical sourcing of 925 sterling silver, precious stones, and semi-precious gemstones.',
    meta: 'Framework: OECD 5-Step Due Diligence Guidance',
    sections: [
      ['1. Responsible Material Sourcing', [
        'Varsha Impex sources 925 sterling silver, gold plating materials, diamonds, and coloured precious and semi-precious gemstones exclusively through vetted trade channels committed to lawful, conflict-free provenance.'
      ]],
      ['2. Zero Tolerance for High-Risk Abuses', [
        'In line with OECD Due Diligence Guidance for Responsible Supply Chains from Conflict-Affected and High-Risk Areas, we neither tolerate nor knowingly engage with suppliers linked to torture, forced or child labour, war crimes, direct or indirect support to non-state armed groups, bribery, or fraudulent origin misrepresentation.'
      ]],
      ['3. Five-Step Due Diligence Practice', [
        'Step 1 — Management Systems: Maintain documented supplier onboarding records and internal responsibility.',
        'Step 2 — Risk Identification: Screen suppliers for origin, compliance history, and financial transparency.',
        'Step 3 — Risk Mitigation: Require corrective action or suspend sourcing if high-risk red flags arise.',
        'Step 4 — Verification: Review supplier declarations, purity test checks, and stone lot documentation.',
        'Step 5 — Transparent Communication: Share origin and treatment disclosures openly with B2B buyers.'
      ]],
      ['4. Honest Gemstone Disclosure', [
        'Natural stones and any standard industry enhancements (such as traditional emerald oiling or heat treatment on corundum/topaz) are disclosed transparently on wholesale quotes and commercial invoices.'
      ]]
    ]
  },
  'certifications': {
    eyebrow: 'Credentials & Verification',
    title: 'Registrations &',
    italic: 'Certifications.',
    lead: 'Verified statutory business registration, 925 silver purity standards, and independent gemological verification options for B2B buyers.',
    meta: 'Registered Entity: Varsha Impex · Jaipur, Rajasthan, India',
    cards: [
      ['Statutory Registration', 'GSTIN: 08AAYPJ9795R1ZZ', 'Registered Indian B2B manufacturer and wholesale supplier in Jaipur, Rajasthan, issuing GST-compliant commercial invoices for domestic and export trade.'],
      ['Alloy Purity Standard', '925 Sterling Silver', 'All sterling silver lines are crafted in genuine 92.5% silver alloy (nickel-free) and carry crisp 925 purity stamping alongside optional private-label marks.'],
      ['Gemstone Verification', 'Independent Lab Testing', 'Independent gemological laboratory certification (such as GIA, IGI, or accredited Jaipur labs) can be arranged upon buyer request for precious stones and bulk lots.'],
      ['Ethical Alignment', 'RJC & OECD Frameworks', 'Internal operations and sourcing follow documented AML/CFT, Human Rights, Grievance, and OECD-aligned Supply Chain policies available in our Legal section.']
    ],
    sections: [
      ['Verification Documents for Wholesale Onboarding', [
        'B2B buyers, retail chains, and international importers onboarding Varsha Impex as a vendor may request copies of our GST registration certificate, bank trade details, and signed OEM Non-Disclosure Agreements (NDAs) via varshaimpex2@gmail.com.'
      ]]
    ]
  }
};

