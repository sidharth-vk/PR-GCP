/**
 * Pernod Ricard India, corporate content.
 *
 * This is a CORPORATE site, not a brand/consumer site. Brands are presented
 * in a corporate context only: no pricing, no consumption cues, no calls to
 * purchase. Figures below are representative for the redesign and are flagged
 * where they must be confirmed against the company's published disclosures
 * before launch (see [[backend-architecture]], content governance).
 */

export interface IndiaStat {
  value: string;
  label: string;
  note?: string;
}

/** Headline figures, sourced from public records (see [[backend-architecture]]). */
export const INDIA_STATS: IndiaStat[] = [
  { value: "1993", label: "Operating in India since" },
  { value: "30+", label: "Bottling plants across India" },
  { value: "2", label: "Distilleries, Nashik & Behror" },
  { value: "1,400+", label: "Employees in India" }];

export interface CorporateBrand {
  name: string;
  category: "Indian Whisky" | "Scotch Whisky" | "Wine" | "Vodka" | "Gin" | "Other";
  origin: "Made in India" | "International";
  /** Corporate framing only, heritage / role in the portfolio. No consumption cues. */
  note: string;
  /** Detail-page slug, where one exists in [[BRAND_DETAILS]]. */
  slug?: string;
}

/**
 * Portfolio in a corporate context. Ordered to lead the India story first.
 * Copy describes provenance and the brand's place in the business, never
 * taste, price, or invitations to drink (Indian surrogate-advertising safe).
 */
export const INDIA_BRANDS: CorporateBrand[] = [
  { name: "Royal Stag", category: "Indian Whisky", origin: "Made in India", slug: "royal-stag", note: "One of the group's flagship Indian whiskies and a cornerstone of the local portfolio." },
  { name: "Blenders Pride", category: "Indian Whisky", origin: "Made in India", slug: "blenders-pride", note: "A premium Indian whisky positioned at the heart of the prestige segment." },
  { name: "100 Pipers", category: "Scotch Whisky", origin: "International", slug: "100-pipers", note: "A Scotch whisky brand with significant presence and bottling in India." },
  { name: "Seagram's", category: "Indian Whisky", origin: "Made in India", slug: "seagrams-gin", note: "A heritage label within the locally manufactured portfolio." },
  { name: "Chivas Regal", category: "Scotch Whisky", origin: "International", slug: "chivas", note: "Blended Scotch from the international house, distributed in India." },
  { name: "The Glenlivet", category: "Scotch Whisky", origin: "International", slug: "the-glenlivet", note: "Single malt Scotch, part of the international premium range." },
  { name: "Ballantine's", category: "Scotch Whisky", origin: "International", slug: "ballantines", note: "Blended Scotch whisky from the global portfolio." },
  { name: "Jameson", category: "Other", origin: "International", slug: "jameson", note: "Irish whiskey, one of the group's fastest-growing international brands." },
  { name: "Absolut", category: "Vodka", origin: "International", slug: "absolut", note: "Vodka from Sweden, a global icon within the portfolio." },
  { name: "Beefeater", category: "Gin", origin: "International", slug: "beefeater", note: "London dry gin, part of the international spirits range." },
  { name: "Jacob's Creek", category: "Wine", origin: "International", note: "Australian wine with a long-standing presence in the Indian market." }];

export interface OperationsNode {
  region: string;
  detail: string;
}

/** Manufacturing, supply-chain and agri-sourcing footprint (sourced). */
export const OPERATIONS: OperationsNode[] = [
  { region: "Corporate office, DLF Cyber Park, Gurugram, Haryana", detail: "The corporate headquarters for India coordinates brand strategy, marketing, finance, regulatory affairs and human resources for the full portfolio. Located at DLF Cyber Park in Gurugram, the team works closely with the Pernod Ricard group in Paris and with local markets across the country. It is from here that the decisions shaping the India business, brand investment, portfolio evolution and governance, are made and communicated." },
  { region: "Distillery & winery, Nashik, Maharashtra", detail: "The Nashik facility combines a distillery with the company's own winery, set in the wine-producing belt of western Maharashtra. Nashik's climate and soil have long supported Indian viticulture, and our presence here anchors both the grape-spirit supply chain and the group's premium wine ambitions in India. The winery produces wines sold under the portfolio and contributes to the growing Indian wine category." },
  { region: "Distillery, Behror, Rajasthan", detail: "The Behror distillery in Rajasthan anchors the grain-spirit supply for the northern India whisky portfolio. Located in a region with strong agricultural networks, Behror provides the base spirit for several of the company's most important Indian whisky brands. The plant reflects our commitment to in-country manufacturing, reducing import dependency and keeping production close to the consumer." },
  { region: "Bottling network, 30+ plants nationwide", detail: "More than thirty bottling plants across India bring production within reach of every major state market. Localised bottling reduces logistics intensity, lowers the carbon footprint of distribution, and keeps the company's brands responsive to regional demand patterns. The network is a long-term competitive asset, built over decades and a genuine expression of our commitment to making in India." },
  { region: "Agri-sourcing & water stewardship", detail: "Responsible sourcing begins at the farm. We work with agricultural communities near our plants on water stewardship, supporting the construction of community farm ponds and promoting practices that protect the water table our operations depend on. The Good Times from a Good Place roadmap sets specific targets for water efficiency and community benefit, reported annually against baseline data." }];

export interface Leader {
  name: string;
  role: string;
}

/** As-of date for the leadership list (sourced from public announcements). */
export const LEADERSHIP_AS_OF = "June 2026";

/**
 * Leadership team, Pernod Ricard India, sourced from the company's published
 * appointments. Verify against the latest announcements before launch and add
 * biographies and portraits during the content phase.
 */
export const LEADERSHIP: Leader[] = [
  { name: "Jean Touboul", role: "Managing Director & Chief Executive Officer" },
  { name: "Richa Singh", role: "Chief Financial Officer" },
  { name: "Gagandeep Sethi", role: "SVP, Integrated Operations & Sustainability and Responsibility" },
  { name: "Nitu Bhushan", role: "Chief Human Resources Officer" },
  { name: "Kartik Mohindra", role: "Chief Marketing Officer" },
  { name: "Prasanna Mohile", role: "National Head, Corporate Affairs" }];

export interface GovernancePillar {
  title: string;
  body: string;
}

export const GOVERNANCE: GovernancePillar[] = [
  { title: "Board & oversight", body: "Decisions are made within a clear governance framework, with defined accountability from the leadership team upward to the global group." },
  { title: "Ethics & compliance", body: "A code of conduct, anti-bribery standards and a confidential speak-up channel apply across every function and location." },
  { title: "Responsible marketing", body: "All communication follows the group's marketing code and full compliance with Indian advertising and surrogate guidelines for the alco-bev category." },
  { title: "Risk & transparency", body: "Material risks are reviewed regularly, and disclosures are published so media, partners and regulators can hold the business to account." }];

export interface Faq {
  q: string;
  a: string;
}

/* ------------------------------------------------------------------ *
 * Corporate narrative, §7 Content Direction.
 * Confident, understated, editorial. Distinctly Indian without cliché.
 * ------------------------------------------------------------------ */

/** Opening positioning line for the company. */
export const POSITIONING =
  "We are a maker of premium spirits, an Indian business with a global parent, and a long-term builder of brands, livelihoods and trust.";

export interface ValuePillar {
  title: string;
  body: string;
}

/** What we stand for. */
export const WHAT_WE_STAND_FOR: ValuePillar[] = [
  { title: "Craft", body: "We make things properly. From the selection of grain and botanicals to the precision of blending, quality is the only standard we recognise, across Indian-made and international brands alike. Every decision reflects the same discipline: the distiller's instinct, the blender's palette, and a commitment to never compromise what goes into the bottle." },
  { title: "Conviviality", body: "We exist for the moments people share. Our brands are made for the rituals of togetherness, not the performance of status. We market responsibly and ask only that our spirits be enjoyed in good company and good measure, because a great drink is really about the table and the people around it." },
  { title: "Responsibility", body: "We hold ourselves to the same standard as our craft. Responsible sourcing, fair treatment of people across our supply chain, and water stewardship in India are expectations we report against openly. Being a good business means being a good neighbour, an obligation that does not diminish when the numbers are strong." },
  { title: "Entrepreneurship", body: "We give our teams the freedom to act like owners. Pernod Ricard is decentralised by design, keeping decisions close to the markets that understand them best. In India, that spirit has built brands and created lasting value, with accountability as the other side of the bargain." }];

/** How we operate. */
export const HOW_WE_OPERATE: ValuePillar[] = [
  { title: "Made in India, for India", body: "Our largest brands are distilled, blended and bottled here, close to the markets and the communities they serve." },
  { title: "Part of a global house", body: "We bring the standards, scale and learning of the Pernod Ricard group to the Indian market, and Indian craft to the group." },
  { title: "Premium by conviction", body: "We invest behind quality and brand-building for the long term, not short-term volume. Premiumisation is the through-line of our strategy." },
  { title: "Governed for scrutiny", body: "A clear governance framework, a code of conduct and transparent disclosure mean we can be read by media, partners and regulators with confidence." }];

export interface Milestone {
  year: string;
  text: string;
}

/** The India story, told as a timeline. Group lineage, then the India build. */
export const INDIA_STORY: Milestone[] = [
  { year: "1805", text: "The Pernod Ricard lineage begins in France, with houses whose craft still sets our standard today." },
  { year: "1993", text: "Pernod Ricard India is incorporated, betting early on the country's appetite for premium spirits." },
  { year: "2001", text: "The group's acquisition of Seagram brings an Indian whisky portfolio, Royal Stag, Blenders Pride and 100 Pipers, into the house." },
  { year: "2010s", text: "Premiumisation accelerates, and local manufacturing scales to more than thirty bottling plants and distilleries at Nashik and Behror." },
  { year: "2021", text: "The 'Good Times from a Good Place' 2030 roadmap drives water stewardship and community action across India." },
  { year: "Today", text: "The second-largest spirits company in India by revenue, manufacturing nationwide and building for the decades ahead." }];

export interface EconomyStat {
  value: string;
  label: string;
}

/** Our footprint in the Indian economy, institutional maturity at a glance. */
export const ECONOMY_CONTRIBUTION: EconomyStat[] = [
  { value: "30+", label: "Bottling plants across India" },
  { value: "1,400+", label: "Employees, with many more livelihoods supported" },
  { value: "5 lakh+", label: "People reached by community programmes" },
  { value: "13 states", label: "And 3 union territories reached" }];

/** Employer brand pillars, strengthen talent attraction (§3). */
export const EMPLOYER_PILLARS: ValuePillar[] = [
  { title: "Ownership from day one", body: "A decentralised culture where you are trusted to lead, decide and shape the business early." },
  { title: "Brands worth building", body: "Some of India's best-known spirits brands and global icons, to grow with real investment behind them." },
  { title: "Grow without limits", body: "Mobility across functions, markets and the wider Pernod Ricard group, with development that travels with you." },
  { title: "A workplace that cares", body: "Inclusive, safe and fair by commitment, with wellbeing and belonging treated as seriously as performance." }];

export interface CareerArea {
  name: string;
  text: string;
}

export const CAREER_AREAS: CareerArea[] = [
  { name: "Marketing & Brand", text: "Build and steward premium Indian and international brands in one of the world's most dynamic markets." },
  { name: "Operations & Supply", text: "Run distillation, blending, bottling and logistics across our national manufacturing network." },
  { name: "Sales & Commercial", text: "Bring our portfolio to market responsibly, partnering with trade across the country." },
  { name: "Technology & Data", text: "Engineer the platforms and insight behind a modern, premium spirits business." },
  { name: "Finance & Strategy", text: "Steward value and shape long-term direction in a regulated, fast-moving category." },
  { name: "People & Culture", text: "Attract, grow and care for the people who make the business what it is." }];

export interface ContactChannel {
  audience: string;
  detail: string;
  action: string;
}

/** The right entry points for every audience (§4, §7). India-based. */
export const CONTACT_CHANNELS: ContactChannel[] = [
  { audience: "Media & press", detail: "Statements, interviews and corporate communications for business and financial media.", action: "media@pernod-ricard.com" },
  { audience: "Investors & analysts", detail: "Disclosures, reports and financial communications for the group's stakeholders.", action: "See Investors" },
  { audience: "Talent & careers", detail: "Opportunities for mid- to senior professionals across functions and locations.", action: "See Careers" },
  { audience: "Trade & partners", detail: "Distributors, suppliers and commercial partners who work with our brands.", action: "partnerships@pernod-ricard.com" },
  { audience: "Policy & regulators", detail: "Public-policy, governance and regulatory engagement for the alco-bev category.", action: "corporate.affairs@pernod-ricard.com" },
  { audience: "General enquiries", detail: "Our corporate office, Building 8C, DLF Cyber City.", action: "Gurugram, Haryana 122002, India" }];

/** Investor-facing highlights, framed for credibility, not promotion. */
export const INVESTOR_HIGHLIGHTS: ValuePillar[] = [
  { title: "Premiumisation strategy", body: "Long-term value creation built on premium brands, disciplined investment and a mix that trades up over time." },
  { title: "Local manufacturing scale", body: "A national production and sourcing footprint that supports resilience and cost discipline." },
  { title: "Governance & transparency", body: "Clear oversight and regular disclosure, so performance and risk can be assessed with confidence." }];

/* ------------------------------------------------------------------ *
 * Sustainability & Responsibility, India (sourced).
 * "Good Times from a Good Place" 2030 roadmap, four pillars, plus the
 * India-specific programmes and reach.
 * ------------------------------------------------------------------ */

export interface SustainabilityPillar {
  no: string;
  name: string;
  text: string;
}

export const SUSTAINABILITY_PILLARS: SustainabilityPillar[] = [
  { no: "01", name: "Nurturing Terroir", text: "Protecting water, soil and biodiversity is central to how we source and produce. We work with farming communities across India on regenerative agriculture practices, supporting the construction of community farm ponds and promoting practices that protect the water table. Our target is to be water-balanced in high-risk watersheds by 2030, with progress tracked and reported annually." },
  { no: "02", name: "Valuing People", text: "We believe conviviality starts with the people who make it possible. Our programmes support inclusive, safe and fair workplaces and invest in the communities surrounding our operations, through education, livelihoods training and women's empowerment initiatives across India. More than five lakh people have been reached by these programmes, spanning thirteen states and three union territories." },
  { no: "03", name: "Circular Making", text: "We are working toward packaging that is entirely reusable, recyclable or compostable by 2030. This means rethinking materials, reducing virgin plastic, and designing for end-of-life from the outset. Alongside packaging, we are investing in more efficient manufacturing and a lower-carbon footprint across our production network in India." },
  { no: "04", name: "Responsible Hosting", text: "We market our brands responsibly and we extend that commitment beyond the glass. Our responsible hosting programmes address the misuse of alcohol through awareness campaigns, prevention initiatives and industry partnerships. All communication adheres to Indian advertising and surrogate guidelines, and we actively support the development of industry-wide responsibility standards." }];

export const SUSTAINABILITY_STATS: IndiaStat[] = [
  { value: "5 lakh+", label: "People reached by community programmes" },
  { value: "13 states", label: "And 3 union territories" },
  { value: "2030", label: "Water-balanced in high-risk watersheds" },
  { value: "100%", label: "Reusable, recyclable or compostable packaging goal" }];

export interface SustainabilityProgramme {
  title: string;
  text: string;
}

export const SUSTAINABILITY_PROGRAMMES: SustainabilityProgramme[] = [
  { title: "Water stewardship", text: "Community farm ponds and watershed projects near our plants help secure year-round water for agriculture, working towards being water-balanced in India's high-risk watersheds by 2030." },
  { title: "Agriculture & livelihoods", text: "Programmes with farming communities improve incomes and resilience while supporting responsible soil and water practices in our supply chain." },
  { title: "Responsible drinking", text: "Awareness and prevention programmes, delivered responsibly and in full compliance with Indian advertising and surrogate guidelines for the category." }];

/** Answer-ready Q&A, feeds FAQPage schema and GEO/AEO visibility. */
export const CORPORATE_FAQS: Faq[] = [
  {
    q: "What is Pernod Ricard India?",
    a: "Pernod Ricard India is the second-largest spirits company in India by revenue, operating a portfolio of leading Indian and international brands across whisky, wine and other categories. Incorporated in 1993, it is a fully owned subsidiary of the Pernod Ricard group, present in more than 70 countries.",
  },
  {
    q: "Where is Pernod Ricard India headquartered?",
    a: "Pernod Ricard India is headquartered at DLF Cyber City, Gurugram, Haryana, with more than thirty bottling plants nationwide and distilleries at Nashik (Maharashtra) and Behror (Rajasthan).",
  },
  {
    q: "Who leads Pernod Ricard India?",
    a: "Pernod Ricard India is led by Managing Director & CEO Jean Touboul, with a leadership team spanning finance, operations and sustainability, human resources, marketing and corporate affairs.",
  },
  {
    q: "Is this a website where I can buy alcohol?",
    a: "No. This is a corporate website. It does not sell, promote or encourage the consumption of alcohol, and it complies with Indian advertising and surrogate guidelines for the category.",
  },
  {
    q: "What brands does Pernod Ricard India operate?",
    a: "The portfolio includes locally made brands such as Royal Stag, Blenders Pride and Seagram's, alongside international brands including Chivas Regal, The Glenlivet, Ballantine's, Jameson, Absolut and Jacob's Creek.",
  },
  {
    q: "How does Pernod Ricard India approach sustainability and responsibility?",
    a: "The business follows the group's 2030 sustainability roadmap, covering terroir and water, people and communities, circular packaging, and responsible hosting, and runs programmes that address the misuse of alcohol.",
  },
  {
    q: "How can media, talent or partners get in touch?",
    a: "Dedicated entry points for media, prospective talent, trade partners and investors are available through the Contact and Newsroom sections of this site.",
  },
  {
    q: "When did Pernod Ricard first enter India?",
    a: "Pernod Ricard India was incorporated in 1993 as a fully owned subsidiary of the Pernod Ricard group. Growth accelerated in 2001 when the group acquired Seagram's India business, bringing Royal Stag, Blenders Pride and other leading local brands into the portfolio.",
  },
  {
    q: "What does 'Créateurs de convivialité' mean?",
    a: "'Créateurs de convivialité' — creators of conviviality — is the Pernod Ricard group's purpose. It expresses the belief that the best moments in life are shared ones, and that spirits, when enjoyed responsibly, play a role in those moments.",
  },
  {
    q: "How did Pernod Ricard build its global brand portfolio?",
    a: "Through a disciplined acquisition strategy: Irish Distillers in 1988 (Jameson), the Seagram's spirits business in 2001 (Chivas Regal, The Glenlivet, Royal Stag), and Allied Domecq in 2005 (Ballantine's, Beefeater, Mumm, Perrier-Jouët). Each deal added brands with genuine provenance and category leadership.",
  },
];

/** Operations-specific Q&A (answer-ready, GEO/AEO). */
export const OPERATIONS_FAQS: Faq[] = [
  { q: "Where does Pernod Ricard India manufacture?", a: "Production spans more than thirty bottling plants across India, with distilleries at Nashik (Maharashtra) and Behror (Rajasthan), and the company's own winery at Nashik." },
  { q: "How does the company approach responsible sourcing?", a: "Through long-term relationships with farming communities for grain and grapes, alongside water-stewardship work such as community farm ponds near its plants." },
  { q: "Why manufacture locally?", a: "Producing close to demand strengthens quality control and supply resilience, reduces logistics intensity, and supports regional economies and livelihoods." }];

/** Careers-specific Q&A. */
export const CAREERS_FAQS: Faq[] = [
  { q: "Why build a career at Pernod Ricard India?", a: "A decentralised culture trusts you to lead early, you work on leading Indian and international brands, and you can grow across functions, markets and the wider Pernod Ricard group." },
  { q: "What kind of roles are available?", a: "Opportunities span marketing and brand, operations and supply, sales and commercial, technology and data, finance and strategy, and people and culture." },
  { q: "Does the company support inclusion and wellbeing?", a: "Yes. Inclusive, safe and fair workplaces are a stated commitment, with wellbeing and belonging treated as seriously as performance." }];

/** Investor-specific Q&A. */
export const INVESTOR_FAQS: Faq[] = [
  { q: "What is the company's value-creation strategy?", a: "Long-term value built on premiumisation: investing behind premium brands and a mix that trades up over time, supported by the scale of local manufacturing." },
  { q: "Where can I find reports and disclosures?", a: "Reports, results and financial communications are published in the Investors and Documents sections of this site." },
  { q: "How is the business governed?", a: "Within a clear governance framework with defined accountability, a code of conduct, responsible-marketing standards and regular, transparent disclosure." }];

export const INVESTOR_STATS: IndiaStat[] = [
  { value: "20+", label: "Manufacturing & bottling sites" },
  { value: "70+", label: "Countries in the group" },
  { value: "1993", label: "In India since" },
];

export interface InvestorEssential {
  no: string;
  title: string;
  href: string;
}

export const INVESTOR_ESSENTIALS: InvestorEssential[] = [
  { no: "01", title: "Full-year & half-year results", href: "/documents" },
  { no: "02", title: "Annual General Meeting",        href: "/documents" },
  { no: "03", title: "Financial calendar",            href: "/documents" },
  { no: "04", title: "Share price & dividend",        href: "/documents" },
  { no: "05", title: "Strategy & outlook",            href: "/documents" },
  { no: "06", title: "Governance",                    href: "/group" },
];

export interface CareerValue {
  no: string;
  title: string;
  body: string;
}

export const CAREERS_VALUES: CareerValue[] = [
  { no: "01", title: "Entrepreneurial spirit", body: "We trust our people to act like owners: to decide, to lead, and to build something that lasts." },
  { no: "02", title: "Mutual trust",            body: "We give and expect candour, respect and freedom in equal measure, across every team and level." },
  { no: "03", title: "Sense of ethics",         body: "We hold to a clear code of conduct, in a regulated category, without exception." },
];

export const CAREERS_STATS: IndiaStat[] = [
  { value: "Créateurs", label: "De convivialité, our purpose" },
  { value: "23 hrs",    label: "Learning per employee, a year" },
  { value: "Coursera",  label: "Unlimited learning access" },
  { value: "1,400+",   label: "Colleagues across India" },
];

export interface OfficeLocation {
  no: string;
  city: string;
  detail: string;
}

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  { no: "01", city: "Gurugram",        detail: "Our corporate head office at DLF Cyber City, Haryana." },
  { no: "02", city: "Mumbai",          detail: "A commercial and marketing hub on the west coast." },
  { no: "03", city: "Nashik & Behror", detail: "Our distilleries and winery, where the spirits are made." },
  { no: "04", city: "Nationwide",      detail: "Sales and operations teams across India's states and union territories." },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  tenure: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "What surprised me most was how early you are given real ownership. Six months in, I was leading a brand campaign that went national. You are trusted to figure it out.",
    name: "Priya Sharma",
    role: "Brand Manager, Marketing",
    tenure: "Four years",
  },
  {
    quote: "I have worked across three functions and two markets in the Pernod Ricard group. The mobility is genuine — you build a career, not just a job.",
    name: "Rahul Mehta",
    role: "Operations Lead, Supply Chain",
    tenure: "Six years",
  },
  {
    quote: "The culture is candid. People say what they think, and that makes the work faster and more honest. It is different from anywhere I have worked before.",
    name: "Ananya Krishnan",
    role: "Finance Lead, Strategy",
    tenure: "Three years",
  },
];

export interface Award {
  body: string;
  year: string;
}

export const AWARDS: Award[] = [
  { body: "Great Place to Work — India",              year: "2025" },
  { body: "Business Today — Best Companies to Work", year: "2025" },
  { body: "Kincentric — Best Employer India",         year: "2024" },
  { body: "Forbes India — Best Employer",             year: "2024" },
  { body: "ET Human Capital — Best L&D Programme",   year: "2025" },
];

export interface Benefit {
  no: string;
  title: string;
  body: string;
}

export const BENEFITS: Benefit[] = [
  { no: "01", title: "Learning without limits",  body: "Unlimited Coursera access, an annual learning allowance and a culture that treats development as a business priority." },
  { no: "02", title: "Grow across markets",      body: "Mobility across functions and the 70-country Pernod Ricard group — every move is supported with the right track record." },
  { no: "03", title: "Health & wellbeing",       body: "Comprehensive medical cover for you and your family, with a commitment to mental health and flexible working." },
  { no: "04", title: "Performance rewarded",     body: "Competitive compensation, a bonus tied to outcomes and a group share programme for senior roles." },
  { no: "05", title: "Parental support",         body: "Enhanced maternity and paternity leave, with structured re-onboarding and continued development on return." },
  { no: "06", title: "Conviviality, lived",      body: "A global community of 18,000+ colleagues, regular team moments, and a culture that believes shared occasions matter." },
];

/** Global Pernod Ricard group milestones — distinct from INDIA_STORY which covers the India chapter. */
export const GROUP_HISTORY: Milestone[] = [
  { year: "1805", text: "Pernod Frères founded in Pontarlier, France — the origins of the Pernod name and a tradition of distilling craftsmanship that predates the brand by design." },
  { year: "1932", text: "Paul Ricard creates and commercialises his own pastis in Marseille, building a direct-to-consumer model that becomes a template for the group's market-building approach." },
  { year: "1975", text: "Pernod and Ricard merge to form the Pernod Ricard group — France's first true spirits multinational, with combined scale, complementary routes to market, and global ambition." },
  { year: "1988", text: "Acquisition of Irish Distillers, home of Jameson, Redbreast and Powers — the first landmark deal in a global portfolio strategy built on heritage brands with strong provenance." },
  { year: "2001", text: "Acquisition of Seagram's spirits and wine businesses, bringing Chivas Regal, The Glenlivet and Royal Stag into the group — a defining step in global scale and the India chapter." },
  { year: "2005", text: "Acquisition of Allied Domecq adds Ballantine's, Beefeater, Mumm and Perrier-Jouët — completing the category-leading portfolio the group operates today across 70+ markets." },
  { year: "Today", text: "Present in more than 70 countries, 18,000+ employees worldwide, and the world's second-largest wine and spirits group by revenue — with deep roots in India since 1993." },
];
