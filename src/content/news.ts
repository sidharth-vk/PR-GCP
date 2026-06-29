/**
 * Newsroom, corporate communications.
 *
 * Each article carries machine-readable publication dates and a category so
 * NewsArticle schema and freshness signals (§9) can be emitted. Body copy is
 * original corporate summary writing for the redesign; replace with editorial
 * sign-off content before launch. Dates are fixed ISO strings (no runtime
 * Date use) so builds are deterministic.
 */
export interface Article {
  slug: string;
  category: "Results" | "Sustainability" | "People" | "Brands" | "Corporate";
  title: string;
  /** One-line standfirst, used in lists and meta description. */
  excerpt: string;
  datePublished: string; // ISO yyyy-mm-dd
  /** Paragraphs of corporate summary copy. */
  body: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: "full-year-performance-update",
    category: "Results",
    title: "Pernod Ricard India reports its full-year performance",
    excerpt: "A summary of the business's annual performance, with continued momentum in the premium portfolio.",
    datePublished: "2026-05-28",
    body: [
      "Pernod Ricard India today shared a summary of its full-year performance, underlining the resilience of its premium-led portfolio and the strength of its Indian and international brands.",
      "The update points to continued investment in local manufacturing, responsible marketing and the talent agenda, in line with the group's long-term value creation strategy.",
      "Detailed figures and supporting disclosures are available in the Investors section of this site."],
  },
  {
    slug: "distillery-water-stewardship-milestone",
    category: "Sustainability",
    title: "A new water-stewardship milestone across Indian operations",
    excerpt: "Progress on the 2030 roadmap, with improved water efficiency at manufacturing and sourcing sites.",
    datePublished: "2026-04-15",
    body: [
      "As part of its 2030 sustainability roadmap, Pernod Ricard India reported progress on water stewardship across its manufacturing and agri-sourcing network.",
      "The work spans efficiency at bottling sites and long-term partnerships with farming communities on responsible soil and water practices.",
      "Sustainability is governed centrally and reported transparently, see the Sustainability & Responsibility section for the full roadmap."],
  },
  {
    slug: "employer-brand-talent-commitment",
    category: "People",
    title: "Strengthening our employer brand and talent commitment",
    excerpt: "New initiatives to attract and develop senior talent across the India business.",
    datePublished: "2026-03-02",
    body: [
      "Pernod Ricard India outlined fresh commitments to its people agenda, from leadership development to an inclusive and safe workplace culture.",
      "The initiatives reinforce the company's ambition to be among the most attractive employers in the Indian premium-goods sector.",
      "Current opportunities and the wider talent proposition are set out in the Careers section."],
  },
  {
    slug: "premiumisation-drives-portfolio-growth",
    category: "Brands",
    title: "Premiumisation continues to drive portfolio growth",
    excerpt: "Demand for prestige Indian whiskies and international brands underlines the company's premium-led strategy.",
    datePublished: "2026-02-18",
    body: [
      "Pernod Ricard India pointed to sustained momentum in its premium portfolio, as Indian consumers continue to trade up across whisky and other categories.",
      "The trend reinforces the company's long-term strategy of investing behind quality and brand-building rather than short-term volume.",
      "The portfolio in a corporate context is set out in the Brands section of this site."],
  },
  {
    slug: "local-manufacturing-investment",
    category: "Corporate",
    title: "Continued investment in local manufacturing",
    excerpt: "Investment across the company's national network of distilleries and bottling plants strengthens resilience and quality.",
    datePublished: "2025-12-05",
    body: [
      "Pernod Ricard India reaffirmed its commitment to local manufacturing, with continued investment across its distilleries and more than thirty bottling plants nationwide.",
      "Producing close to demand supports quality, supply resilience and the regional economies and livelihoods connected to the company's operations.",
      "Details of the manufacturing footprint are available in the Operations section."],
  },
  {
    slug: "responsible-hosting-programme-expansion",
    category: "Corporate",
    title: "Expanding responsible-hosting programmes nationwide",
    excerpt: "Programmes that address the misuse of alcohol reach more communities across India.",
    datePublished: "2026-01-20",
    body: [
      "Pernod Ricard India expanded its responsible-hosting and prevention programmes, extending their reach across more markets in the country.",
      "The programmes form part of the company's commitment to conviviality enjoyed responsibly, and are delivered in line with Indian advertising and surrogate guidelines.",
      "This is a corporate initiative and does not promote the consumption of alcohol."],
  },
  {
    slug: "chivas-25-years-india",
    category: "Brands",
    title: "Chivas Regal marks 25 years of premium growth in India",
    excerpt: "A milestone for one of the group's flagship Scotch whiskies and a marker of how Indian premium consumption has evolved.",
    datePublished: "2026-05-05",
    body: [
      "Chivas Regal marks its twenty-fifth year as an established presence in the Indian market, a journey that mirrors the country's growing appetite for premium international spirits.",
      "The brand's longevity reflects Pernod Ricard's long-term commitment to building category-defining names rather than chasing short-term volume.",
      "The portfolio in a corporate context is set out in the Brands section of this site."],
  },
  {
    slug: "supplier-sustainability-network",
    category: "Sustainability",
    title: "Extending the 2030 roadmap through our supplier network",
    excerpt: "New sustainability commitments with key Indian suppliers take the 2030 roadmap upstream into the supply chain.",
    datePublished: "2025-11-12",
    body: [
      "Pernod Ricard India has formalised sustainability commitments with a number of key Indian suppliers, extending its 2030 roadmap upstream into the supply chain.",
      "The agreements cover water efficiency, responsible sourcing practices and a pathway to circular packaging, consistent with the group's global standards.",
      "Progress will be reported as part of the annual sustainability disclosure."],
  },
  {
    slug: "talent-development-programme",
    category: "People",
    title: "Launching a structured talent-development programme",
    excerpt: "A new programme supports high-potential talent across all functions with structured learning and leadership exposure.",
    datePublished: "2025-10-14",
    body: [
      "Pernod Ricard India has launched a structured talent-development programme designed to accelerate high-potential colleagues across all functions.",
      "The programme combines formal learning, cross-functional projects and senior leadership exposure, building on the company's Coursera partnership and annual learning target.",
      "Current opportunities are set out in the Careers section of this site."],
  },
  {
    slug: "responsible-marketing-code-update",
    category: "Corporate",
    title: "Updated responsible-marketing standards for all Indian brands",
    excerpt: "Revised internal marketing guidelines reinforce the commitment to responsible communication in a regulated category.",
    datePublished: "2025-08-30",
    body: [
      "Pernod Ricard India has revised its responsible-marketing standards, reinforcing commitments to communication that is legal, decent and honest.",
      "The guidelines apply across all brand activity in India and are consistent with the group's global marketing code and Indian advertising regulations for the alco-bev category.",
      "Responsible marketing is covered in the Sustainability & Responsibility section."],
  },
  {
    slug: "independent-board-director",
    category: "Corporate",
    title: "Board of directors welcomes new independent director",
    excerpt: "A new independent director brings expertise in sustainability, governance and regulated consumer industries.",
    datePublished: "2025-07-22",
    body: [
      "Pernod Ricard India's board of directors has appointed a new independent director, strengthening its governance capability in sustainability and corporate responsibility.",
      "The appointment reflects the company's commitment to transparent oversight, balanced board composition and independent challenge.",
      "Governance information is published in the Investors section of this site."],
  },
  {
    slug: "h1-fy25-results",
    category: "Results",
    title: "H1 FY25 results: resilient premium demand",
    excerpt: "The half-year results confirm continued performance in the premium segment despite a mixed operating backdrop.",
    datePublished: "2025-02-10",
    body: [
      "Pernod Ricard India's H1 FY25 results confirm continued momentum in the premium portfolio, reflecting the strength of its brand investment strategy.",
      "The company highlighted the resilience of consumer demand for premium spirits in India, underlined by trade-up trends visible across its portfolio.",
      "Detailed disclosures are available in the Investors and Documents sections of this site."],
  }];

export const ARTICLE_BY_SLUG: Record<string, Article> = Object.fromEntries(
  ARTICLES.map((a) => [a.slug, a]));

/** Format an ISO date for display without locale-dependent runtime calls. */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
