export type BrandCategory =
  | "Aperitif"
  | "Champagne"
  | "Cognac & Brandy"
  | "Gin"
  | "Irish Whiskey"
  | "Liqueur & Bitters"
  | "Rum"
  | "Scotch Whisky"
  | "Tequila & Mezcal"
  | "Vodka"
  | "Wine"
  | "World Whiskies";

export const BRAND_CATEGORIES: BrandCategory[] = [
  "Aperitif",
  "Champagne",
  "Cognac & Brandy",
  "Gin",
  "Irish Whiskey",
  "Liqueur & Bitters",
  "Rum",
  "Scotch Whisky",
  "Tequila & Mezcal",
  "Vodka",
  "Wine",
  "World Whiskies",
];

export interface BrandProduct {
  name: string;
  description: string;
  image: string | null;
}

export interface GlobalBrand {
  name: string;
  slug: string;
  category: BrandCategory;
  tagline: string;
  description: string;
  story: string;
  logo: string | null;
  heroImage: string;
  bottleImage: string | null;
  products: BrandProduct[];
  availableInIndia: boolean;
}

export const GLOBAL_BRANDS: GlobalBrand[] = [
  {
    name: "100 Pipers",
    slug: "100-pipers",
    category: "Scotch Whisky",
    tagline: "Smooth Scotch for everyone",
    description:
      "100 Pipers is a blended Scotch whisky known for its smooth, accessible character and rich heritage. It has long been a gateway to Scotch whisky for a global audience.",
    story:
      "Named after the legendary 100 pipers who led Bonnie Prince Charlie's army, 100 Pipers celebrates Scottish spirit and tradition. Crafted from a blend of Highland and Speyside malts, it delivers a gentle, mellow profile that makes it one of the most approachable Scotch whiskies in the world. Its popularity across Asia and India reflects the brand's commitment to quality at scale. Every bottle carries the promise of genuine Scotch character made accessible to all.",
    logo: "/images/pernod/85-100-pipers_240.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage:
      "/images/bottles/brands/100-pipers/01-100-pipers-whisky-bottle-75c_1280-png.jpg",
    products: [
      {
        name: "100 Pipers 8 Year Old",
        description:
          "A smooth blended Scotch aged eight years, offering notes of honey, vanilla, and gentle oak.",
        image:
          "/images/bottles/brands/100-pipers/01-100-pipers-whisky-bottle-75c_1280-png.jpg",
      },
      {
        name: "100 Pipers Deluxe",
        description:
          "An elevated expression with a richer, fuller body and deeper fruit notes.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Aberlour",
    slug: "aberlour",
    category: "Scotch Whisky",
    tagline: "Speyside's sherry-matured gem",
    description:
      "Aberlour is a classic Speyside single malt celebrated for its generous sherry cask influence. Rich, sweet, and complex, it is a benchmark of the region.",
    story:
      "Founded in 1879 on the banks of the River Lour in the Speyside region, Aberlour has built its reputation on exceptional sherry cask maturation. The distillery's use of both ex-bourbon and ex-sherry casks produces a whisky of remarkable depth, with flavours of dark fruit, spice, and chocolate. The A'Bunadh expression — bottled at cask strength — has become a cult favourite among connoisseurs worldwide. Aberlour's commitment to traditional craft distilling keeps it firmly in the upper tier of Speyside malts.",
    logo: "/images/pernod/49-aberlour_logo_240.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage:
      "/images/bottles/brands/aberlour/01-brand-aberlour-packshot-1280px-removebg-.jpg",
    products: [
      {
        name: "Aberlour 12 Year Old",
        description:
          "Double cask matured in ex-bourbon and sherry casks, delivering rich dried fruit and warming spice.",
        image:
          "/images/bottles/brands/aberlour/01-brand-aberlour-packshot-1280px-removebg-.jpg",
      },
      {
        name: "Aberlour A'Bunadh",
        description:
          "A cask-strength non-chill-filtered expression drawn exclusively from Oloroso sherry butts.",
        image: null,
      },
      {
        name: "Aberlour 16 Year Old",
        description:
          "Extended maturation yields an even more complex profile of dark fruit, toffee, and oak.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Absolut",
    slug: "absolut",
    category: "Vodka",
    tagline: "Born from one source",
    description:
      "Absolut is one of the world's most iconic vodka brands, produced in Åhus, Sweden, using winter wheat and local water. Its clean, smooth character has made it a global bartender's staple.",
    story:
      "Since 1879, Absolut has been distilled in the small town of Åhus in southern Sweden, drawing on a single source of deep well water and locally grown winter wheat. The continuous distillation process removes impurities while preserving the grain's natural sweetness. Absolut's distinctive apothecary-inspired bottle, launched in 1979, became one of the most recognisable designs in spirits history. The brand's flavour range and collaborations with artists have kept it at the forefront of global vodka culture for nearly five decades.",
    logo: "/images/pernod/35-brand-absolut-logo-240px_1.png",
    heroImage: "/images/pernod/05-h78a1974.jpg",
    bottleImage:
      "/images/bottles/brands/absolut/01-absolut_vodka_700ml_front_standard_trans.jpg",
    products: [
      {
        name: "Absolut Original",
        description:
          "The classic expression — smooth, clean, and subtly grainy with a hint of dried fruit.",
        image:
          "/images/bottles/brands/absolut/01-absolut_vodka_700ml_front_standard_trans.jpg",
      },
      {
        name: "Absolut Elyx",
        description:
          "A luxury single-estate vodka distilled in a vintage copper still for exceptional silkiness.",
        image: null,
      },
      {
        name: "Absolut Lime",
        description:
          "A vibrant flavoured vodka with fresh lime zest, perfect for cocktails.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Altos",
    slug: "altos",
    category: "Tequila & Mezcal",
    tagline: "Crafted for cocktails",
    description:
      "Olmeca Altos is a premium tequila crafted in the Los Altos highlands of Jalisco, celebrated by bartenders worldwide for its vibrant agave character and mixability.",
    story:
      "Created in collaboration with world-renowned bartenders Dré Masso and Henry Besant, Altos was designed from the ground up to perform in cocktails without sacrificing quality. The agave is cooked in traditional hornos ovens and crushed by a volcanic stone tahona wheel, preserving the plant's natural sweetness and earthy depth. Sourced from the cool highland region of Los Altos, the blue agave develops a fruitier, more refined profile than lowland varieties. Altos is now a benchmark for bartenders seeking authentic tequila character in classic and contemporary cocktails alike.",
    logo: "/images/pernod/50-brand-altos-logo-240px_0.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage:
      "/images/bottles/brands/altos/01-brand-altos-packshot-1280px-png.jpg",
    products: [
      {
        name: "Altos Plata",
        description:
          "An unaged silver tequila bursting with fresh agave, citrus, and herbal notes.",
        image:
          "/images/bottles/brands/altos/01-brand-altos-packshot-1280px-png.jpg",
      },
      {
        name: "Altos Reposado",
        description:
          "Rested in American oak barrels for two months, adding soft vanilla and caramel to the agave base.",
        image: null,
      },
      {
        name: "Altos Añejo",
        description:
          "Aged for 18 months in ex-bourbon barrels, yielding a rich, complex tequila with toasted oak and dried fruit.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Ararat",
    slug: "ararat",
    category: "Cognac & Brandy",
    tagline: "Armenia's legendary brandy",
    description:
      "Ararat is Armenia's most celebrated brandy, distilled from local grape varieties and aged in centuries-old cellars beneath Mount Ararat. It has been a symbol of Armenian craft since 1887.",
    story:
      "Founded in 1887 in Yerevan, the Ararat distillery sits in the shadow of the iconic Mount Ararat and draws on Armenia's ancient winemaking traditions. The brandy is distilled from indigenous grape varieties grown in the Ararat Valley and matured in Caucasian oak casks in underground cellars that maintain a constant temperature. Winston Churchill was famously fond of Ararat brandies, receiving cases as diplomatic gifts during the Second World War. Today Ararat remains a source of national pride, representing the distinctive terroir and craftsmanship of the Caucasus region.",
    logo: "/images/pernod/86-brand-ararat-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/21-maison_martell_interior_2880x1234.jpg",
    bottleImage:
      "/images/bottles/brands/ararat/01-ararat_7yo_bottle-png.jpg",
    products: [
      {
        name: "Ararat 5 Star",
        description:
          "A five-year-old Armenian brandy with notes of dried apricot, vanilla, and delicate oak.",
        image:
          "/images/bottles/brands/ararat/01-ararat_7yo_bottle-png.jpg",
      },
      {
        name: "Ararat 7 Year Old",
        description:
          "A more rounded, mature expression with deeper fruit and a smooth, lingering finish.",
        image: null,
      },
      {
        name: "Ararat Akhtamar 10 Year Old",
        description:
          "An aged premium expression with rich complexity, named after the historic island church of Lake Van.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Augier",
    slug: "augier",
    category: "Cognac & Brandy",
    tagline: "The original cognac house",
    description:
      "Augier is the oldest cognac house in France, founded in 1643, and has been revived to explore the full terroir diversity of the Cognac region with contemporary sophistication.",
    story:
      "Established in 1643 — predating the birth of cognac as a category — Augier is the world's oldest cognac house, recently brought back to life with a visionary approach to terroir. Unlike most cognac producers who blend across regions, Augier creates single-terroir expressions that highlight the distinct character of each of the Cognac crus. The house works closely with independent winemakers and uses innovative distillation and maturation techniques while respecting centuries of tradition. Augier represents cognac's future as much as its past, bridging heritage with exploration.",
    logo: "/images/pernod/51-brand-augier-logo-blue-240px.png",
    heroImage: "/images/pernod-lifestyle/21-maison_martell_interior_2880x1234.jpg",
    bottleImage:
      "/images/bottles/brands/augier/00-brand-augier-packshot-1280px-png.jpg",
    products: [
      {
        name: "Augier L'Océanique",
        description:
          "A coastal terroir cognac with fresh, saline notes and elegant floral complexity.",
        image:
          "/images/bottles/brands/augier/00-brand-augier-packshot-1280px-png.jpg",
      },
      {
        name: "Augier Le Forestier",
        description:
          "A forest-influenced expression with earthy depth, mushroom, and aged wood character.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Avión",
    slug: "avion",
    category: "Tequila & Mezcal",
    tagline: "Ultra-premium highland tequila",
    description:
      "Avión is an ultra-premium tequila from the Los Altos highlands of Jalisco, crafted through an unusually slow filtration process that delivers exceptional clarity and smoothness.",
    story:
      "Founded in 2010, Avión quickly established itself as one of the most coveted ultra-premium tequilas in the world, earning recognition at the San Francisco World Spirits Competition. Produced from 100% blue agave grown at high altitude in Los Altos, the spirit undergoes an ultra-slow filtration process lasting 72 hours — far longer than industry standard — which contributes to its renowned smoothness. Avión gained global fame after being featured prominently in the television series Entourage, cementing its status as a luxury lifestyle brand. Today it remains a benchmark for premium tequila craftsmanship.",
    logo: "/images/pernod/52-brand-avion-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage:
      "/images/bottles/brands/avion/00-brand-avion-packshot-1280px-png.jpg",
    products: [
      {
        name: "Avión Silver",
        description:
          "An unaged tequila with pure agave flavour, crisp citrus, and a remarkably smooth finish.",
        image:
          "/images/bottles/brands/avion/00-brand-avion-packshot-1280px-png.jpg",
      },
      {
        name: "Avión Reposado",
        description:
          "Aged six months in small American oak barrels, with notes of caramel, vanilla, and roasted agave.",
        image: null,
      },
      {
        name: "Avión Añejo",
        description:
          "Aged 14 months for a rich, full-bodied expression with dark chocolate, coffee, and oak.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Ballantine's",
    slug: "ballantines",
    category: "Scotch Whisky",
    tagline: "Leave an impression",
    description:
      "Ballantine's is one of the world's best-selling Scotch whiskies, a masterfully blended expression of Scottish craftsmanship that has been enjoyed globally since 1827.",
    story:
      "Founded by George Ballantine in Edinburgh in 1827, Ballantine's has grown from a single grocery shop to one of the most recognised Scotch whisky brands on the planet. The blend draws on whiskies from over 50 Scottish distilleries, including the house malts from Miltonduff and Glenburgie, creating a consistently smooth and complex character. Ballantine's Finest — the flagship expression — offers a gentle balance of fruit, vanilla, and smoke that has won fans from Tokyo to São Paulo. The brand's philosophy of 'Leave an impression' reflects its belief that real character is worth sharing.",
    logo: "/images/pernod/36-ballantines_logo_240.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage:
      "/images/bottles/brands/ballantines/01-finest-20dark-2070cl-20bottle-20ballanti.jpg",
    products: [
      {
        name: "Ballantine's Finest",
        description:
          "The flagship blend — light, smooth, and approachable with notes of vanilla, honey, and citrus.",
        image:
          "/images/bottles/brands/ballantines/01-finest-20dark-2070cl-20bottle-20ballanti.jpg",
      },
      {
        name: "Ballantine's 12 Year Old",
        description:
          "A more mature blend with deeper fruit, toffee, and a hint of smoke from Islay malts.",
        image: null,
      },
      {
        name: "Ballantine's 17 Year Old",
        description:
          "An aged blend of exceptional complexity, with sandalwood, dried fruit, and a long, elegant finish.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Beefeater",
    slug: "beefeater",
    category: "Gin",
    tagline: "London's original gin",
    description:
      "Beefeater is the only major gin still distilled in the heart of London, crafted to a recipe unchanged since 1863. Its bold juniper character makes it the definitive London Dry Gin.",
    story:
      "James Burrough began distilling Beefeater in Chelsea in 1863, and the gin has remained true to his original nine-botanicals recipe ever since. Produced at the Kennington distillery in London, Beefeater is one of the most awarded gins in the world, prized by bartenders for its robust juniper backbone and citrus brightness. Master Distiller Desmond Payne — the most experienced gin distiller alive — has guided the brand's quality and innovation for decades. The iconic Beefeater Yeoman Warder label is a nod to London's heritage, embodying the gin's quintessentially British character.",
    logo: "/images/pernod/37-beefeater-logo_240.png",
    heroImage: "/images/pernod-lifestyle/11-beefeater_kv_958x1048_0.jpg",
    bottleImage:
      "/images/bottles/brands/beefeater/01-beefeater_1280-png.jpg",
    products: [
      {
        name: "Beefeater London Dry",
        description:
          "The classic expression — bold juniper, fresh citrus peel, and warming spice.",
        image:
          "/images/bottles/brands/beefeater/01-beefeater_1280-png.jpg",
      },
      {
        name: "Beefeater 24",
        description:
          "A premium expression steeping two varieties of tea alongside the classic botanicals for added depth.",
        image: null,
      },
      {
        name: "Beefeater Pink Strawberry",
        description:
          "A contemporary flavoured gin with natural strawberry and the classic Beefeater botanical base.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Blenders Pride",
    slug: "blenders-pride",
    category: "World Whiskies",
    tagline: "Pride of the connoisseur",
    description:
      "Blenders Pride is India's leading prestige whisky, blending imported Scotch malts with Indian grain spirit to deliver a smooth, sophisticated character favoured by discerning consumers.",
    story:
      "Launched in India in 1995, Blenders Pride was crafted to meet the aspirations of India's growing class of discerning whisky drinkers. The expression blends imported Scotch malt whiskies with high-quality Indian grain spirit, creating a uniquely smooth and approachable profile suited to the Indian palate. Its sleek, distinctive bottle and prestige positioning helped define the premium whisky category in the subcontinent. Blenders Pride has consistently been one of India's top-selling premium whiskies, reflecting both the brand's quality and its deep cultural resonance.",
    logo: "/images/pernod/87-blenders-pride_240.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage:
      "/images/bottles/brands/blenders-pride/01-blenders-pride_1280-png.jpg",
    products: [
      {
        name: "Blenders Pride",
        description:
          "The flagship expression — smooth, balanced, and subtly smoky with vanilla and fruit notes.",
        image:
          "/images/bottles/brands/blenders-pride/01-blenders-pride_1280-png.jpg",
      },
      {
        name: "Blenders Pride Reserve Collection",
        description:
          "An elevated expression with a higher proportion of aged Scotch malts and added complexity.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Bumbu",
    slug: "bumbu",
    category: "Rum",
    tagline: "The original craft rum",
    description:
      "Bumbu is a handcrafted rum rooted in the 17th-century maritime tradition of blending rums with spices, drawing on the finest Caribbean sugarcane and natural botanicals.",
    story:
      "Inspired by the original 'bumbo' blends favoured by buccaneers and traders of the 1600s, Bumbu rum revives an historic tradition of spiced Caribbean spirits. Distilled and blended across Barbados, Guyana, Jamaica, and Panama, the rum combines pot and column still distillates aged up to 15 years for exceptional depth. Natural spices, herbs, and sugarcane are added without artificial flavouring, creating a rich, warming expression with notes of vanilla, banana, and exotic spice. Bumbu has quickly become one of the most celebrated craft rums in the world.",
    logo: "/images/pernod/62-bumbu.png",
    heroImage: "/images/pernod-lifestyle/29-havana-club.jpg",
    bottleImage:
      "/images/bottles/brands/bumbu/01-bumbu_packshot_240x640-png.jpg",
    products: [
      {
        name: "Bumbu The Original",
        description:
          "A blend of Caribbean rums with natural spices — vanilla, cinnamon, and nutmeg in perfect harmony.",
        image:
          "/images/bottles/brands/bumbu/01-bumbu_packshot_240x640-png.jpg",
      },
      {
        name: "Bumbu XO",
        description:
          "A solera-aged expression finished in bourbon casks for a richer, more complex character.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Château Sainte Marguerite",
    slug: "chateau-sainte-marguerite",
    category: "Wine",
    tagline: "Provence rosé excellence",
    description:
      "Château Sainte Marguerite is a prestigious Provence estate producing world-class rosé wines from the Côtes de Provence appellation, celebrated for their elegance and pale hue.",
    story:
      "Nestled in the heart of the Côtes de Provence appellation near the Gulf of Saint-Tropez, Château Sainte Marguerite has been crafting wines since the 18th century. The estate's commitment to sustainable viticulture and minimal intervention in the cellar allows the terroir to express itself fully in each bottle. Its flagship Symphonie rosé has earned an exceptional reputation for balance, freshness, and typicity. The château's premium Fantastique range pushes the boundaries of Provençal winemaking with extended maceration and barrel ageing.",
    logo: null,
    heroImage: "/images/pernod-lifestyle/34-mumm_moulin_verzenay.jpg",
    bottleImage:
      "/images/bottles/brands/chateau-sainte-marguerite/00-saint_marguerite_bottle_png-png.jpg",
    products: [
      {
        name: "Symphonie Rosé",
        description:
          "A classic Provence rosé with pale salmon colour and flavours of fresh peach, strawberry, and herbs.",
        image:
          "/images/bottles/brands/chateau-sainte-marguerite/00-saint_marguerite_bottle_png-png.jpg",
      },
      {
        name: "Fantastique Rosé",
        description:
          "A premium cuvée from the estate's finest parcels, with greater depth and cellaring potential.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Chivas Regal",
    slug: "chivas-regal",
    category: "Scotch Whisky",
    tagline: "Live with chivalry",
    description:
      "Chivas Regal is the world's leading luxury blended Scotch whisky, renowned for its smooth, rich character and the art of blending Scotch whiskies since 1801.",
    story:
      "The Chivas Brothers established their reputation as purveyors of fine whisky to the Royal family in Aberdeen in the early 19th century, and Chivas Regal became the world's first luxury blended Scotch when it launched in 1909. The blend's signature smoothness comes from the house malt Strathisla — Scotland's oldest working distillery — combined with whiskies aged a minimum of 12 years. From its iconic 12 Year Old to the ultra-premium Chivas Regal 25, each expression embodies the Chivas philosophy of generosity and sharing. The brand's 'Live with chivalry' ethos reflects its belief that true luxury is about the spirit of giving.",
    logo: "/images/pernod/38-chivas_logo_blue_240.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage:
      "/images/bottles/brands/chivas/01-packshot_-_chivas-png.jpg",
    products: [
      {
        name: "Chivas Regal 12 Year Old",
        description:
          "The classic blend — smooth and generous with notes of honey, apple, and vanilla.",
        image:
          "/images/bottles/brands/chivas/01-packshot_-_chivas-png.jpg",
      },
      {
        name: "Chivas Regal 18 Year Old",
        description:
          "A rich, complex blend with dried fruit, dark chocolate, and a lingering hazelnut finish.",
        image: null,
      },
      {
        name: "Chivas Regal 25 Year Old",
        description:
          "The pinnacle of the range — a supremely elegant blend of whiskies aged at least 25 years.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Código 1530",
    slug: "codigo-1530",
    category: "Tequila & Mezcal",
    tagline: "Ultra-premium artisan tequila",
    description:
      "Código 1530 is a small-batch, ultra-premium tequila crafted in the birthplace of tequila — Jalisco, Mexico — using agave harvested at peak maturity and the purest water.",
    story:
      "Named after the year the first documented agave cultivation began in Mexico, Código 1530 was created by a tight-knit group of friends seeking to produce the finest possible tequila without compromise. The blue agave is slow-cooked in traditional hornos and fermented with natural airborne yeasts, while the spirit is distilled in small copper pot stills. What sets Código apart is its use of high-end wine barrels for maturation — from French white oak to Napa Cabernet casks — imparting extraordinary complexity. The brand remains a passion project, focused on quality over volume.",
    logo: "/images/pernod/64-codigo_logo_blue.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage:
      "/images/bottles/brands/codigo-1530/01-codigo_1530_rosa_336_x_1280-png.jpg",
    products: [
      {
        name: "Código 1530 Blanco",
        description:
          "An unaged tequila of exceptional purity, with floral agave, citrus, and a silky finish.",
        image:
          "/images/bottles/brands/codigo-1530/01-codigo_1530_rosa_336_x_1280-png.jpg",
      },
      {
        name: "Código 1530 Rosa",
        description:
          "Rested in uncharred Napa Valley Cabernet Sauvignon barrels, yielding a stunning pale pink tequila.",
        image: null,
      },
      {
        name: "Código 1530 Añejo",
        description:
          "Aged 18 months in French white oak barrels, with vanilla, butterscotch, and warm agave spice.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Del Maguey",
    slug: "del-maguey",
    category: "Tequila & Mezcal",
    tagline: "The soul of mezcal",
    description:
      "Del Maguey Single Village Mezcal is the pioneer of artisanal mezcal, sourcing hand-crafted spirits from remote Zapotec villages in Oaxaca, Mexico, since 1995.",
    story:
      "Founded by Ron Cooper in 1995, Del Maguey almost single-handedly introduced authentic artisanal mezcal to the world, long before the category became fashionable. Each expression is produced by a specific indigenous Zapotec family in a remote Oaxacan village using techniques unchanged for centuries — wild agave, wood-fired pit roasting, stone milling, and open-air fermentation. The name 'Del Maguey' means 'of the agave plant,' reflecting the brand's reverence for the raw material and the communities that cultivate it. Del Maguey has won numerous awards and remains the gold standard for terroir-driven, culturally authentic mezcal.",
    logo: "/images/pernod/53-brand-delmaguey-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Del Maguey Vida",
        description:
          "The flagship expression — balanced and approachable, with smoke, fruit, and earthy agave.",
        image: null,
      },
      {
        name: "Del Maguey San Luis del Rio",
        description:
          "A village-specific mezcal of remarkable complexity, with intense smoke, tropical fruit, and minerality.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Elyx Vodka",
    slug: "elyx-vodka",
    category: "Vodka",
    tagline: "Single estate luxury vodka",
    description:
      "Absolut Elyx is a luxury single-estate vodka distilled using a vintage 1921 copper column still, producing an exceptionally silky spirit with a unique handcrafted character.",
    story:
      "Absolut Elyx is produced from wheat grown on a single estate — the Råbelöf Castle in southern Sweden — ensuring full traceability from field to bottle. The spirit is distilled in a manually operated copper column still from 1921, a technique that requires the skill of an experienced distiller and cannot be replicated by automated processes. The copper catalysis during distillation removes impurities and creates a luxurious, almost creamy texture that sets Elyx apart from all other vodkas. This commitment to artisanal, estate-grown production has made Elyx the benchmark for ultra-premium vodka globally.",
    logo: null,
    heroImage: "/images/pernod/05-h78a1974.jpg",
    bottleImage: null,
    products: [
      {
        name: "Absolut Elyx",
        description:
          "A silky, complex vodka with hints of white pepper, grain sweetness, and a long, clean finish.",
        image: null,
      },
      {
        name: "Absolut Elyx Magnum",
        description:
          "The same exceptional spirit presented in a stunning 1.75L copper-inspired bottle for collectors.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Havana Club",
    slug: "havana-club",
    category: "Rum",
    tagline: "The soul of Cuba",
    description:
      "Havana Club is the authentic Cuban rum, crafted in the tradition of the island's legendary rum masters using the unique sugarcane and climate of Cuba.",
    story:
      "Born in Cuba in 1934, Havana Club embodies the spirit, culture, and soul of the island. Produced at the San José distillery using a unique blend of column and pot still distillation, the rum is aged in the humid Cuban climate, which accelerates maturation and contributes to its distinctive smooth, dry character. The brand's ongoing partnership with the Cuban state distillery ensures that every bottle carries genuine Cuban provenance. From Havana Club Añejo 3 to the revered Unión expression, the range showcases the full spectrum of Cuban rum-making artistry.",
    logo: "/images/pernod/39-havana_club_logo-resize_blue.png",
    heroImage: "/images/pernod-lifestyle/29-havana-club.jpg",
    bottleImage: null,
    products: [
      {
        name: "Havana Club Añejo 3 Años",
        description:
          "Light, fresh, and dry — the perfect Cuban rum for a classic Mojito or Daiquiri.",
        image: null,
      },
      {
        name: "Havana Club Añejo 7 Años",
        description:
          "Rich and complex after seven years in oak, with notes of tobacco, caramel, and dried fruit.",
        image: null,
      },
      {
        name: "Havana Club Selección de Maestros",
        description:
          "A premium blend selected by Cuba's Maestros del Ron for exceptional depth and smoothness.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Imperial",
    slug: "imperial",
    category: "World Whiskies",
    tagline: "India's whisky of choice",
    description:
      "Imperial Blue is one of India's most popular whiskies, blending Scotch malt whiskies with Indian grain spirit in a smooth, accessible style.",
    story:
      "Imperial Blue holds a cherished place in the hearts of Indian whisky drinkers, offering a consistent and approachable blend that suits a wide range of occasions. The whisky blends imported Scotch malts with premium Indian grain spirit, creating a balanced profile with light fruity notes and a gentle sweetness. Its 'Men will be Men' advertising campaigns became cult viewing in India, making Imperial Blue a cultural phenomenon as much as a beverage brand. Generations of Indian consumers have been introduced to whisky through Imperial Blue's reliable, friendly character.",
    logo: "/images/pernod/88-imperial_logo_240.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Imperial Blue",
        description:
          "A smooth, light blend of Scotch malts and Indian grain spirit with a crisp, clean finish.",
        image: null,
      },
      {
        name: "Imperial Blue Superior Grain Whisky",
        description:
          "A premium grain-forward expression offering a lighter, more delicate drinking experience.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Italicus",
    slug: "italicus",
    category: "Liqueur & Bitters",
    tagline: "The essence of Italy",
    description:
      "Italicus Rosolio di Bergamotto is a premium Italian liqueur celebrating the rare bergamot citrus of Calabria, crafted using ancient Rosolio traditions and hand-selected botanicals.",
    story:
      "Created by spirits entrepreneur Giuseppe Gallo in 2016, Italicus revived the near-forgotten Italian Rosolio liqueur tradition using bergamot oranges from the Calabrian coast — the same prized citrus used in Earl Grey tea. The liqueur is produced in Turin using a cold maceration process that preserves the delicate floral and citrus aromas of the bergamot. Eight additional botanicals including chamomile, lavender, and gentian add layers of complexity, creating a uniquely Italian expression. Italicus quickly became a favourite among the world's top bartenders, winning the IWSC Spirits Innovator of the Year award.",
    logo: "/images/pernod/55-brand-italicus-logo-240px_0.png",
    heroImage: "/images/pernod-lifestyle/31-midleton_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Italicus Rosolio di Bergamotto",
        description:
          "A floral, citrus-forward liqueur with bergamot, chamomile, and lavender on the palate.",
        image: null,
      },
      {
        name: "Italicus Spritz",
        description:
          "A serve combining Italicus with Prosecco and green olives — the signature Italian aperitivo.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "J.P. Wiser's",
    slug: "jp-wisers",
    category: "World Whiskies",
    tagline: "Canada's most trusted whisky",
    description:
      "J.P. Wiser's is one of Canada's oldest and most respected whisky brands, crafting a range of expressions that showcase the smooth, approachable character of Canadian rye whisky.",
    story:
      "Founded by John Philip Wiser in 1857 in Prescott, Ontario, J.P. Wiser's has been producing Canadian whisky for over 160 years. The brand pioneered the art of blending light corn whiskies with peppery rye distillates — a technique that defines the Canadian whisky style. Produced at the historic Hiram Walker & Sons distillery in Windsor, Ontario, each expression reflects generations of accumulated knowledge and craftsmanship. From the approachable Wiser's Deluxe to the premium Wiser's 18 Year Old, the range demonstrates the remarkable diversity achievable within the Canadian whisky tradition.",
    logo: "/images/pernod/89-brand_jpwiser_logo_blue.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Wiser's Deluxe",
        description:
          "A smooth, versatile Canadian whisky with notes of vanilla, caramel, and light rye spice.",
        image: null,
      },
      {
        name: "Wiser's Small Batch",
        description:
          "A richer, more complex expression from smaller casks with dried fruit and warming spice.",
        image: null,
      },
      {
        name: "Wiser's 18 Year Old",
        description:
          "A premium aged Canadian whisky of exceptional smoothness with toasted oak and dark fruit.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Jacob's Creek",
    slug: "jacobs-creek",
    category: "Wine",
    tagline: "Australia's most loved wine",
    description:
      "Jacob's Creek is Australia's most celebrated wine brand, crafting wines of exceptional quality and character from the world-class vineyards of South Australia since 1847.",
    story:
      "Named after the creek that runs through the Barossa Valley where Johann Gramp planted his first vines in 1847, Jacob's Creek has grown to become Australia's most exported wine brand. The winery draws on fruit from premier growing regions across South Australia including the Barossa Valley, Clare Valley, and Coonawarra to craft wines of consistent quality and regional character. The Double Barrel range, finished in whisky casks, exemplifies the brand's innovative spirit, while the Heritage series celebrates the diversity of Australia's wine-growing landscapes. Jacob's Creek remains a trusted ambassador for Australian wine on the world stage.",
    logo: "/images/pernod/jacobscreek-logo.png",
    heroImage: "/images/pernod-lifestyle/34-mumm_moulin_verzenay.jpg",
    bottleImage: null,
    products: [
      {
        name: "Jacob's Creek Classic Shiraz",
        description:
          "A quintessential Australian Shiraz with rich dark plum, black pepper, and chocolate.",
        image: null,
      },
      {
        name: "Jacob's Creek Double Barrel Shiraz",
        description:
          "Aged in Scotch whisky barrels for added spice and complexity beyond the classic expression.",
        image: null,
      },
      {
        name: "Jacob's Creek Classic Chardonnay",
        description:
          "A fresh, fruit-driven white wine with peach, melon, and a touch of creamy oak.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Jameson",
    slug: "jameson",
    category: "Irish Whiskey",
    tagline: "Sine Metu — without fear",
    description:
      "Jameson is the world's best-selling Irish whiskey, triple-distilled for exceptional smoothness and crafted in Midleton, Cork, since 1780.",
    story:
      "John Jameson founded his distillery on Bow Street in Dublin in 1780, establishing standards for triple distillation and quality that remain central to the brand today. The whiskey is a blend of pot still and grain whiskies, matured in a combination of ex-bourbon and ex-sherry casks for a minimum of four years. Triple distillation — a hallmark of the Jameson process — removes harsh elements and delivers the signature smoothness that has made it the gateway Irish whiskey for millions. Produced at the Midleton Distillery in Cork since 1975, Jameson now sells over 10 million cases per year, making it one of the most successful spirits brands in history.",
    logo: "/images/pernod/40-brand-jameson-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/27-jameson_distillery_bow_st_bar.jpg",
    bottleImage:
      "/images/bottles/brands/jameson/01-brand-jameson-packshot-1280px-png.jpg",
    products: [
      {
        name: "Jameson Original",
        description:
          "Triple-distilled for smoothness — light fruity notes with a hint of spice and vanilla.",
        image:
          "/images/bottles/brands/jameson/01-brand-jameson-packshot-1280px-png.jpg",
      },
      {
        name: "Jameson Black Barrel",
        description:
          "Finished in double-charred barrels for an extra layer of sweetness and vanilla.",
        image: null,
      },
      {
        name: "Jameson Caskmates IPA Edition",
        description:
          "Finished in craft beer barrels for a hop-forward twist on the classic Jameson character.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Jefferson's",
    slug: "jeffersons",
    category: "World Whiskies",
    tagline: "Curious by nature",
    description:
      "Jefferson's is a small-batch Kentucky Bourbon celebrated for its experimentally minded approach to ageing, blending, and finishing, producing some of the most innovative whiskeys in America.",
    story:
      "Founded in Louisville, Kentucky, in 1997 by Trey Zoeller, Jefferson's Bourbon was named in honour of Thomas Jefferson's legendary curiosity and love of wine and spirits. The brand is known for its relentless experimentation — from ocean ageing aboard rolling ships to finishing in wine, rum, and cognac casks — always seeking to push the boundaries of flavour. Jefferson's Ocean Aged at Sea, where barrels travel thousands of nautical miles before bottling, has become one of the most talked-about innovations in American whiskey. Every release reflects Zoeller's belief that curiosity is the distiller's greatest tool.",
    logo: "/images/pernod/56-jeffersons-bourbon-blue.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Jefferson's Very Small Batch",
        description:
          "A classic small-batch bourbon with caramel, vanilla, oak, and a smooth, warming finish.",
        image: null,
      },
      {
        name: "Jefferson's Ocean Aged at Sea",
        description:
          "Aged while sailing the world's oceans, developing a distinctive salty, complex character.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Kahlúa",
    slug: "kahlua",
    category: "Liqueur & Bitters",
    tagline: "Mexico's coffee liqueur",
    description:
      "Kahlúa is the world's leading coffee liqueur, crafted in Veracruz, Mexico, using locally grown Arabica coffee and sugarcane rum to create an indulgent, rich flavour.",
    story:
      "Made in the fertile Veracruz region of Mexico since 1936, Kahlúa draws on the exceptional Arabica coffee beans grown on the slopes of the Orizaba volcano. The coffee is freshly harvested and cold-pressed to extract maximum flavour before being blended with locally produced sugarcane rum and vanilla. The result is a deeply aromatic, sweet liqueur that forms the heart of classic cocktails like the White Russian and Espresso Martini. Kahlúa's connection to its Mexican origin — from the sugarcane to the coffee growers — gives it an authenticity that sets it apart from imitators.",
    logo: "/images/pernod/90-kahlua-logo_240.png",
    heroImage: "/images/pernod-lifestyle/31-midleton_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Kahlúa Original",
        description:
          "The classic coffee liqueur — rich roasted coffee, vanilla, and sweet rum on the palate.",
        image: null,
      },
      {
        name: "Kahlúa Espresso Martini Kit",
        description:
          "A convenient ready-to-mix kit combining Kahlúa with premium cold brew coffee.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Kenwood",
    slug: "kenwood",
    category: "Wine",
    tagline: "Sonoma's benchmark winery",
    description:
      "Kenwood Vineyards is a respected Sonoma County winery producing varietal wines that express the diverse terroir of California's most dynamic wine-growing region.",
    story:
      "Founded in 1970 in the Sonoma Valley town of Kenwood, the winery quickly established a reputation for premium varietal wines that honestly reflected Sonoma County's diverse growing conditions. The winery's Artist Series Cabernet Sauvignon — featuring original artwork on each vintage label since 1975 — became a collectors' icon and helped elevate Sonoma County's reputation on the world stage. From Sauvignon Blanc and Chardonnay to Pinot Noir and Zinfandel, Kenwood's range showcases the breadth of varietals that thrive in Sonoma's varied microclimates. The winery continues to be a reliable ambassador for California's premium wine culture.",
    logo: "/images/pernod/100-brand-kenwood-logo-240px_0.png",
    heroImage: "/images/pernod-lifestyle/34-mumm_moulin_verzenay.jpg",
    bottleImage: null,
    products: [
      {
        name: "Kenwood Sonoma County Cabernet Sauvignon",
        description:
          "A classic Sonoma Cab with dark cherry, blackcurrant, and structured tannins.",
        image: null,
      },
      {
        name: "Kenwood Artist Series Cabernet Sauvignon",
        description:
          "The flagship collectible, featuring original artwork and premium single-vineyard fruit.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "KI NO BI",
    slug: "ki-no-bi",
    category: "Gin",
    tagline: "Kyoto's craft dry gin",
    description:
      "KI NO BI is Japan's first craft gin, distilled at The Kyoto Distillery using a quintessentially Japanese palette of botanicals including yuzu, green tea, and bamboo.",
    story:
      "Founded in 2016 in the ancient city of Kyoto, KI NO BI — meaning 'the beauty of the seasons' in Japanese — was the first distillery in Japan dedicated solely to gin. The distillery uses locally sourced water from the Fushimi district, known for its exceptional purity, and distils six botanical groups separately before blending. Botanicals include Kyoto-grown hinoki wood, bamboo, yellow yuzu citrus, gyokuro green tea, and sansho pepper, creating a distinctly Japanese gin unlike anything produced elsewhere. KI NO BI has rapidly become one of the most sought-after craft gins in the world, earning accolades for its precision and innovation.",
    logo: "/images/pernod/82-knb_logo_250.png",
    heroImage: "/images/pernod-lifestyle/11-beefeater_kv_958x1048_0.jpg",
    bottleImage: null,
    products: [
      {
        name: "KI NO BI Kyoto Dry Gin",
        description:
          "The signature expression — yuzu citrus, green tea, and bamboo on a juniper base.",
        image: null,
      },
      {
        name: "KI NO BI SEI",
        description:
          "A higher-strength, more intense version with amplified botanical character.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "L'Orbe",
    slug: "lorbe",
    category: "Vodka",
    tagline: "The world in a bottle",
    description:
      "L'Orbe is a premium vodka crafted from a unique blend of grains sourced from multiple countries, each contributing a different dimension to the spirit's complex character.",
    story:
      "L'Orbe takes its name from the French word for 'the orb' — a symbol of the world — reflecting its philosophy of combining the finest grain spirit traditions from across the globe. The vodka is distilled from wheat, rye, and barley sourced from carefully selected terroirs in Europe, each grain variety contributing distinct textural and flavour qualities. The blending of these distillates creates a vodka of remarkable complexity and balance, far beyond what a single-grain spirit can achieve. L'Orbe represents a sophisticated, cosmopolitan approach to vodka production.",
    logo: null,
    heroImage: "/images/pernod/05-h78a1974.jpg",
    bottleImage: null,
    products: [
      {
        name: "L'Orbe Vodka",
        description:
          "A multi-grain vodka with a creamy texture, subtle spice, and a clean, elegant finish.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "La Hechicera",
    slug: "la-hechicera",
    category: "Rum",
    tagline: "The art of Colombian rum",
    description:
      "La Hechicera is an ultra-premium Colombian rum aged in a traditional solera system using barrels up to 21 years old, crafted by the Riascos family on Colombia's Caribbean coast.",
    story:
      "Born on Colombia's Caribbean coast in the city of Barranquilla, La Hechicera — meaning 'the enchantress' — is a labour of love by three siblings of the Riascos family who wanted to share the best of Colombia's rum-making heritage with the world. The rum is aged in a traditional solera system using a selection of barrels ranging from 12 to 21 years old, creating a rich, complex spirit of remarkable consistency. The warm, humid Caribbean climate accelerates maturation, producing a rum with unusual depth for its age. La Hechicera is a testament to artisanal craft, family tradition, and Colombia's extraordinary terroir.",
    logo: "/images/pernod/67-la-20hechicera-202.png",
    heroImage:
      "/images/pernod-lifestyle/30-originalsizejpeg-la_hechicera_finales_web-44_0.jpg",
    bottleImage: null,
    products: [
      {
        name: "La Hechicera Fine Aged Rum",
        description:
          "A solera-aged Colombian rum with butterscotch, dark fruit, vanilla, and warm oak spice.",
        image: null,
      },
      {
        name: "La Hechicera Reserva de la Familia",
        description:
          "A special family reserve expression of deeper complexity from older barrels in the solera.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Lillet",
    slug: "lillet",
    category: "Aperitif",
    tagline: "France's beloved aperitif",
    description:
      "Lillet is a sophisticated French aperitif wine from Bordeaux, blended with macerated fruit liqueurs to create a delicately sweet, floral, and refreshing drink.",
    story:
      "Created in 1872 in the village of Podensac near Bordeaux, Lillet was the brainchild of brothers Paul and Raymond Lillet, who blended Bordeaux wines with fruit liqueurs from the French colonies. The aperitif gained international fame when Ian Fleming's James Bond ordered a 'Vesper' Martini made with Kina Lillet in Casino Royale in 1953. Lillet Blanc — the flagship expression — is made from Sauvignon Blanc and Sémillon wines from Bordeaux, macerated with sweet and bitter orange peels from Spain and the Caribbean. Served chilled over ice with an orange slice, it remains the epitome of the French art de vivre.",
    logo: "/images/pernod/57-logo_lillet_blue_240.png",
    heroImage: "/images/pernod-lifestyle/31-midleton_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Lillet Blanc",
        description:
          "The classic white expression — fresh citrus, honey, and floral notes with a gentle bitterness.",
        image: null,
      },
      {
        name: "Lillet Rosé",
        description:
          "A rosé aperitif with delicate red fruit, rose petal, and refreshing citrus.",
        image: null,
      },
      {
        name: "Lillet Rouge",
        description:
          "A red expression with Merlot-based wine and exotic fruit for a richer, spicier aperitif.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Long John",
    slug: "long-john",
    category: "Scotch Whisky",
    tagline: "Bold Highland blended Scotch",
    description:
      "Long John is a classic blended Scotch whisky with Highland roots, named after the legendary 'Long John' Macdonald who established the Ben Nevis Distillery in 1825.",
    story:
      "Named after John 'Long John' Macdonald — a towering figure in the history of Scottish distilling — Long John Scotch whisky traces its heritage to the Ben Nevis Distillery in Fort William, at the foot of Scotland's highest mountain. The blend combines Highland malts with lighter grain whiskies to create a smooth, accessible Scotch with genuine character. Though less prominent internationally than some of its stablemates, Long John has a loyal following in its key markets for its honest quality and approachable pricing. The brand carries the rugged spirit of the Scottish Highlands in every bottle.",
    logo: "/images/pernod/91-brand-long-john-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Long John Blended Scotch",
        description:
          "A smooth, balanced blend with gentle smoke, vanilla, and light Highland fruit.",
        image: null,
      },
      {
        name: "Long John Special Reserve",
        description:
          "A more mature expression offering greater complexity and a richer, rounder palate.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Longitude 77",
    slug: "longitude-77",
    category: "World Whiskies",
    tagline: "India's luxury single malt",
    description:
      "Longitude 77 is a premium Indian single malt whisky crafted at the 77th longitude — the meridian that runs through the heart of India — celebrating the country's rich whisky heritage.",
    story:
      "Named for the 77th meridian east that passes through India's capital, New Delhi, Longitude 77 represents the pinnacle of Indian single malt whisky production. Produced at the Seagram's distillery using Indian barley and matured in the extreme climate of the subcontinent, the spirit develops complexity at a pace far beyond what Scottish conditions allow. The whisky embodies India's emergence as a serious force in the global single malt category, offering a distinctive profile shaped by the intense heat and seasonal variation of the Indian climate. Longitude 77 is crafted to stand alongside the world's finest single malts.",
    logo: "/images/pernod/68-logo_longitude_blue.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Longitude 77",
        description:
          "An Indian single malt with tropical fruit, spice, and a rich, warming oak finish.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Lot No. 40",
    slug: "lot-no-40",
    category: "World Whiskies",
    tagline: "Canada's finest rye whisky",
    description:
      "Lot No. 40 is an award-winning Canadian single copper pot still rye whisky, reviving a 19th-century tradition of 100% rye distillation for uncompromising spice and character.",
    story:
      "Lot No. 40 is a tribute to the original Canadian rye whisky tradition, made entirely from 100% rye in a single copper pot still — a method rarely used in Canada today. Produced at the Hiram Walker & Sons distillery in Windsor, Ontario, the whisky delivers an intensely flavourful rye character with notes of cinnamon, nutmeg, and dried fruit. The name references an actual land registry lot from the Wiser family farm in 19th-century Ontario, honouring the pioneering spirit of early Canadian distillers. Lot No. 40 has won multiple World Whiskies Awards and is considered one of the finest Canadian whiskies ever made.",
    logo: null,
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Lot No. 40 Rye Whisky",
        description:
          "A single copper pot still rye of stunning complexity — cinnamon, rye bread, and dark fruit.",
        image: null,
      },
      {
        name: "Lot No. 40 Dark Oak",
        description:
          "Finished in heavily toasted barrels for added vanilla, caramel, and barrel char.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Luc Belaire",
    slug: "luc-belaire",
    category: "Champagne",
    tagline: "Celebrate in style",
    description:
      "Luc Belaire is a Burgundian sparkling wine brand celebrated for its striking bottle design and vibrant style, making it a favourite at luxury celebrations and cultural events worldwide.",
    story:
      "Luc Belaire was created to bring an accessible luxury sparkling wine experience to a new generation of consumers, drawing on fruit from the Burgundy region of France. The brand's distinctive frosted bottle and bold marketing — championed by Jay-Z, Rick Ross, and other cultural icons — made it a phenomenon in premium nightlife and entertainment. Belaire Rosé, made from Grenache and Cinsault grapes with bubbles from secondary fermentation, delivers a fresh, fruit-forward style at an accessible price point. The brand represents a democratisation of luxury sparkling wine without compromising on French craftsmanship.",
    logo: "/images/pernod/69-belaire.png",
    heroImage: "/images/pernod-lifestyle/34-mumm_moulin_verzenay.jpg",
    bottleImage:
      "/images/bottles/brands/belaire/01-belaire-20ros-c3-a9-2075-20cl-png.jpg",
    products: [
      {
        name: "Belaire Rare Rosé",
        description:
          "A vibrant rosé sparkling wine with fresh strawberry, peach, and floral notes.",
        image:
          "/images/bottles/brands/belaire/01-belaire-20ros-c3-a9-2075-20cl-png.jpg",
      },
      {
        name: "Belaire Rare Gold",
        description:
          "A brut sparkling wine with crisp green apple, citrus, and fine persistent bubbles.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Malibu",
    slug: "malibu",
    category: "Liqueur & Bitters",
    tagline: "Life's better with Malibu",
    description:
      "Malibu is the world's best-selling coconut-flavoured spirit, a Caribbean rum-based liqueur that captures the carefree spirit of sun, surf, and tropical living.",
    story:
      "Launched in 1982, Malibu was created to bring the flavours of the Caribbean to a global audience in a light, accessible format. The spirit is made from Caribbean rum blended with natural coconut extract, producing the iconic sweet, tropical flavour loved by millions. Its simple, versatile character makes it the cornerstone of easy-drinking cocktails like the Piña Colada and Malibu & Cola. Over four decades, Malibu has grown from a niche tropical drink into a globally recognised brand, synonymous with a sunny, optimistic lifestyle.",
    logo: "/images/pernod/41-malibu_logo_240.png",
    heroImage: "/images/pernod-lifestyle/31-midleton_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Malibu Original",
        description:
          "The classic coconut rum liqueur — sweet, smooth, and unmistakably tropical.",
        image: null,
      },
      {
        name: "Malibu Passion Fruit",
        description:
          "A fruity twist on the original with bold passion fruit alongside the Caribbean coconut.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Malfy",
    slug: "malfy",
    category: "Gin",
    tagline: "Italian gin, pure passion",
    description:
      "Malfy is an Italian gin crafted on the Amalfi coast using Italian juniper, coastal botanicals, and four expressions each inspired by a different Italian citrus fruit.",
    story:
      "Born in the Moncalieri distillery near Turin in 2016, Malfy was created by the Vergnano family to bring the vibrancy and sunshine of the Italian coast to gin. Each expression uses Italian-grown juniper as its backbone and celebrates a different regional citrus — from the famous pink grapefruit of Sicily to the lemons of the Amalfi coast. The distillery uses a copper pot still and cold maceration to preserve the delicate aromatic oils of the fresh citrus peels. Malfy has rapidly become one of the fastest-growing gin brands in the world, capturing the imagination of consumers and bartenders who seek authenticity and vivid flavour.",
    logo: "/images/pernod/59-malfy_blue_240.png",
    heroImage: "/images/pernod-lifestyle/11-beefeater_kv_958x1048_0.jpg",
    bottleImage: null,
    products: [
      {
        name: "Malfy Con Limone",
        description:
          "Vibrant Italian lemon gin with sun-drenched Amalfi Coast lemon peel and juniper.",
        image: null,
      },
      {
        name: "Malfy Con Arancia",
        description:
          "A blood orange gin made with Sicilian blood oranges for a bittersweet, bright character.",
        image: null,
      },
      {
        name: "Malfy Originale",
        description:
          "The classic Italian dry gin with coastal herbs, juniper, and a hint of Riviera citrus.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Martell",
    slug: "martell",
    category: "Cognac & Brandy",
    tagline: "The oldest cognac house",
    description:
      "Martell is the oldest of the great cognac houses, founded in 1715 and renowned for its distinctive Borderies-focused style — lighter, floral, and nut-forward.",
    story:
      "Jean Martell founded his cognac house in Cognac, France, in 1715, making Martell the oldest of the four major cognac houses. The brand's signature style comes from its emphasis on eaux-de-vie from the Borderies cru — the smallest and rarest of the six Cognac growing areas — prized for its violet and walnut character. Martell pioneered the use of the Tronçais oak forest's tight-grained barrels for maturation, which impart an exceptional finesse and silkiness to the spirit. From the iconic Martell VS to the peerless L'Or de Jean Martell, the range encompasses over three centuries of accumulated cognac mastery.",
    logo: "/images/pernod/43-martell_logo_240.png",
    heroImage: "/images/pernod-lifestyle/21-maison_martell_interior_2880x1234.jpg",
    bottleImage: null,
    products: [
      {
        name: "Martell VS Single Distillery",
        description:
          "A young, vibrant cognac with fresh fruit, vanilla, and a smooth, approachable finish.",
        image: null,
      },
      {
        name: "Martell VSOP Aged in Red Barrels",
        description:
          "Four-year-old cognac matured in specially selected red oak casks for warmth and complexity.",
        image: null,
      },
      {
        name: "Martell XO",
        description:
          "A prestigious extra old cognac of remarkable depth — dried fruit, leather, and Borderies violets.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Method & Madness",
    slug: "method-and-madness",
    category: "Irish Whiskey",
    tagline: "Experimental Irish distilling",
    description:
      "Method & Madness is the experimental whiskey range from the Midleton Distillery, where master distillers push the boundaries of Irish whiskey through unconventional cask finishes and grain combinations.",
    story:
      "Created by the master distillers at the Midleton Distillery in Cork, Method & Madness embodies the creative freedom to experiment beyond the constraints of established whiskey traditions. Each expression in the range explores a different dimension — from virgin Spanish oak and French limousin finishes to single pot still and grain combinations. The philosophy balances analytical rigour ('Method') with creative intuition ('Madness'), resulting in whiskies of genuine innovation that still respect the craft of Irish distilling. The range is aimed at curious whiskey explorers who want to discover what Irish distilling is capable of.",
    logo: "/images/pernod/60-brand-method-and-madness-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/27-jameson_distillery_bow_st_bar.jpg",
    bottleImage: null,
    products: [
      {
        name: "Method & Madness Single Grain",
        description:
          "Finished in virgin Spanish oak, with light tropical fruit and toasted coconut.",
        image: null,
      },
      {
        name: "Method & Madness Single Pot Still",
        description:
          "A French limousin oak finish yielding creamy vanilla, spice, and classic Irish pot still character.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Midleton Very Rare",
    slug: "midleton-very-rare",
    category: "Irish Whiskey",
    tagline: "Ireland's most prestigious whiskey",
    description:
      "Midleton Very Rare is Ireland's most prestigious annual whiskey release, a carefully curated blend of the finest casks from the Midleton Distillery, released every year since 1984.",
    story:
      "Since 1984, the Master Distiller at Midleton has hand-selected the finest casks from the distillery's warehouses to craft each year's Midleton Very Rare release. No two vintages are identical — the blend changes year to year based on what the distillery's stocks have to offer, making each release a unique statement of the distiller's art. The whiskey is produced using a combination of pot still and grain distillates, aged in American bourbon barrels, and presented in a hand-numbered, individually signed bottle. Midleton Very Rare is not merely a whiskey but an annual celebration of Ireland's greatest distilling achievement.",
    logo: "/images/pernod/61-brand-midleton-very-rare-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/27-jameson_distillery_bow_st_bar.jpg",
    bottleImage: null,
    products: [
      {
        name: "Midleton Very Rare Annual Vintage",
        description:
          "Ireland's most coveted annual release — a hand-selected, individually numbered whiskey of extraordinary character.",
        image: null,
      },
      {
        name: "Midleton Very Rare Silent Distillery Collection",
        description:
          "Ultra-rare expressions from silent Irish distilleries, representing irreplaceable pieces of history.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Monkey 47",
    slug: "monkey-47",
    category: "Gin",
    tagline: "47 botanicals, one legend",
    description:
      "Monkey 47 is a complex, handcrafted Schwarzwald Dry Gin from Germany's Black Forest, distilled with an extraordinary 47 botanicals sourced from around the world.",
    story:
      "Created in 2010 in the Black Forest of Baden-Württemberg, Germany, Monkey 47 draws its name from its unique combination of 47 botanicals and its 47% ABV. The recipe was inspired by Wing Commander Montgomery Collins, who settled in the Black Forest after the Second World War and began crafting gin using local ingredients — including the prized lingonberries and spruce tips of the region. Produced in tiny batches of 1,500 bottles, the gin undergoes maceration, distillation, and a final rest in earthenware containers before being bottled by hand. Monkey 47 has become one of the most awarded and sought-after craft gins in the world.",
    logo: "/images/pernod/70-brand-monkey-47-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/11-beefeater_kv_958x1048_0.jpg",
    bottleImage: null,
    products: [
      {
        name: "Monkey 47 Schwarzwald Dry Gin",
        description:
          "The flagship — 47 botanicals create a complex tapestry of citrus, floral, herbal, and spice.",
        image: null,
      },
      {
        name: "Monkey 47 Distiller's Cut",
        description:
          "An annual limited edition with a specially selected 48th botanical for added intrigue.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Mumm",
    slug: "mumm",
    category: "Champagne",
    tagline: "Only the best",
    description:
      "G.H. Mumm is one of the world's great Champagne houses, producer of the iconic Cordon Rouge and official Champagne of Formula 1, with roots in Reims since 1827.",
    story:
      "Founded in Reims in 1827 by German merchants, G.H. Mumm quickly became one of Champagne's most prestigious producers, renowned for the red ribbon — the 'Cordon Rouge' — originally a symbol of the Légion d'honneur. The house's flagship Cordon Rouge is one of the best-selling Champagnes in the world, a testament to chef de cave Laurent Fresnet's skill in blending wines from over 70 Premiers and Grands Crus villages. Mumm's long association with Formula 1 — providing the victory podium Champagne — has made its distinctive magnum shower an iconic image of sporting triumph. The house upholds its philosophy that 'only the best' is worthy of celebration.",
    logo: "/images/pernod/44-brand-mumm-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/34-mumm_moulin_verzenay.jpg",
    bottleImage: null,
    products: [
      {
        name: "Mumm Cordon Rouge Brut",
        description:
          "The iconic flagship — fresh red fruit, citrus, and toasty brioche with fine, persistent bubbles.",
        image: null,
      },
      {
        name: "Mumm Grand Cordon Rosé",
        description:
          "A prestige rosé Champagne with strawberry, peach, and delicate floral notes.",
        image: null,
      },
      {
        name: "Mumm R. Lalou",
        description:
          "The pinnacle of the Mumm range — a prestige cuvée from Grand Cru vineyards of exceptional depth.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Ojo de Tigre",
    slug: "ojo-de-tigre",
    category: "Tequila & Mezcal",
    tagline: "Mezcal with a tiger's soul",
    description:
      "Ojo de Tigre is a premium mezcal crafted in Oaxaca, Mexico, honouring the traditions of Zapotec culture with agave roasted in earthen pits for a distinctive smoky complexity.",
    story:
      "Inspired by the rituals and mysticism of Oaxacan indigenous culture, Ojo de Tigre — meaning 'eye of the tiger' — is a handcrafted mezcal produced using agave cooked for days in underground pits lined with hot stones. The resulting spirit carries the distinctive earthy, smoky depth that defines great Oaxacan mezcal, balanced by the natural sweetness of the agave plant. Traditional stone mills and open-air clay pot fermentation ensure the spirit retains the cultural authenticity of its origins. Ojo de Tigre represents mezcal's growing recognition as one of the world's most complex and culturally rich spirits.",
    logo: "/images/pernod/42-ojo-de-tigre-logo_bleu.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Ojo de Tigre Mezcal",
        description:
          "A traditional Oaxacan mezcal with earthy smoke, roasted agave, and a long, warming finish.",
        image: null,
      },
      {
        name: "Ojo de Tigre Reposado",
        description:
          "A rested mezcal with softened smoke and added vanilla and caramel from American oak.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Olmeca",
    slug: "olmeca",
    category: "Tequila & Mezcal",
    tagline: "Born from the highlands",
    description:
      "Olmeca is a bold, authentic tequila produced in the highlands of Jalisco, crafted for those who want genuine agave flavour at an accessible price point.",
    story:
      "Named after the ancient Olmec civilisation — the earliest known major civilisation of Mesoamerica — Olmeca tequila draws on Mexico's deepest roots to craft an honest, flavourful spirit. Produced from blue agave grown in the volcanic soils of the Los Altos highlands, the spirit benefits from cooler temperatures and richer soils that produce agave with superior sugar content and complexity. Olmeca uses traditional oven cooking and copper pot distillation to deliver authentic character, making it a trusted choice in bars and homes across the globe. The brand's accessible pricing and genuine quality have made it one of the world's most widely distributed tequilas.",
    logo: "/images/pernod/92-brand-olmeca-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Olmeca Blanco",
        description:
          "An unaged silver tequila with fresh agave, citrus peel, and a clean, crisp finish.",
        image: null,
      },
      {
        name: "Olmeca Reposado",
        description:
          "Aged two months in American oak for a smooth, balanced tequila with vanilla and light spice.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Ostoya",
    slug: "ostoya",
    category: "Vodka",
    tagline: "Poland's finest rye vodka",
    description:
      "Ostoya is a premium Polish rye vodka of exceptional purity, crafted using traditional Polish distillation methods and the finest locally grown rye grain.",
    story:
      "Rooted in Poland's centuries-old vodka-making tradition, Ostoya is produced from 100% Polish rye, a grain long considered the gold standard for premium vodka production. The spirit undergoes multiple distillations and filtrations to achieve a purity and smoothness that reflects the finest Polish craftsmanship. Ostoya's clean, slightly spicy rye character and silky texture make it a natural choice for sipping neat or in classic vodka cocktails. The brand honours Poland's deep cultural connection to rye vodka, a tradition that predates many of the world's most celebrated spirit categories.",
    logo: "/images/pernod/73-ostoya-logo_240.png",
    heroImage: "/images/pernod/05-h78a1974.jpg",
    bottleImage: null,
    products: [
      {
        name: "Ostoya Rye Vodka",
        description:
          "A clean, spicy Polish rye vodka with a silky mouthfeel and a crisp, dry finish.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Passport Scotch",
    slug: "passport-scotch",
    category: "Scotch Whisky",
    tagline: "Your ticket to flavour",
    description:
      "Passport Scotch is a light, smooth blended Scotch whisky crafted for global explorers who seek an accessible, easy-drinking Scotch with genuine character.",
    story:
      "Launched in the 1960s, Passport Scotch was one of the first Scotch whiskies deliberately crafted for the emerging international market, particularly in Latin America and Asia where lighter, smoother Scotch styles were preferred. The blend uses a high proportion of grain whisky alongside selected Highland malts to create a refreshingly light and easy-drinking character. Its accessible style and competitive pricing have made it a staple in high-volume markets from Mexico to Brazil. Passport Scotch embodies the idea that great Scotch whisky should be available to everyone, everywhere.",
    logo: "/images/pernod/93-brand-passport-scotch-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Passport Scotch",
        description:
          "A light, smooth, and balanced blended Scotch — gentle malt sweetness and a clean finish.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Pastis 51",
    slug: "pastis-51",
    category: "Aperitif",
    tagline: "The taste of Provence",
    description:
      "Pastis 51 is a classic French anise-flavoured spirit from Marseille, a beloved symbol of Provençal culture and the quintessential warm-weather aperitif.",
    story:
      "Created in 1951 — hence the name — Pastis 51 is produced by Pernod Ricard in Marseille, the spiritual home of pastis in southern France. The spirit is made from star anise, liquorice root, and a blend of Provençal herbs that create its iconic milky-white louche when water is added. Deeply embedded in the social fabric of southern French life, Pastis 51 is enjoyed as an afternoon aperitif from the Mediterranean coast to the mountains of Provence. Its distinctive sweetness and anise warmth have made it a staple of French terrasse culture for over 70 years.",
    logo: "/images/pernod/94-pastis_51_logo_240.png",
    heroImage: "/images/pernod-lifestyle/31-midleton_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Pastis 51",
        description:
          "The classic Provençal pastis — anise, liquorice, and herbs that turn milky white with water.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Pernod",
    slug: "pernod",
    category: "Aperitif",
    tagline: "The original anise spirit",
    description:
      "Pernod is the original French anise spirit, born from the historic absinthe tradition and now celebrated as a sophisticated, herbaceous aperitif with over 200 years of heritage.",
    story:
      "Henri-Louis Pernod founded his distillery in Pontarlier, France, in 1805, producing absinthe at industrial scale for the first time and building the foundations of what would become one of the world's great spirits companies. Following the ban on absinthe in 1915, the Pernod brand evolved to produce a lighter anise-flavoured spirit that retained the herbaceous complexity of the original recipe without wormwood. Today's Pernod is made from green anise and star anise alongside a blend of Provençal plants, creating a fresh, aromatic aperitif with unmistakable French character. The brand's heritage makes it one of the most historically significant spirits in the world.",
    logo: "/images/pernod/74-brand-pernod-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/31-midleton_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Pernod Anise",
        description:
          "The classic expression — fresh green anise, fennel, and herbs in a smooth, balanced aperitif.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Perrier-Jouët",
    slug: "perrier-jouet",
    category: "Champagne",
    tagline: "The art of Champagne",
    description:
      "Perrier-Jouët is one of Champagne's most artistic houses, producing floral, delicate wines from premier Grand Cru vineyards and celebrated for the iconic Art Nouveau Belle Epoque bottle.",
    story:
      "Founded in Épernay in 1811 by Pierre-Nicolas Perrier and Adèle Jouët, Perrier-Jouët quickly established itself as a house of rare refinement and artistic vision. The house's enduring association with art reached its zenith in 1902 when it commissioned the Art Nouveau designer Emile Gallé to create the anemone-adorned Belle Epoque bottle — one of the most beautiful packages in all of luxury goods. The Chardonnay-dominant wines drawn from Cramant and Avize Grand Crus deliver the house's signature floral elegance and finesse. Perrier-Jouët's Belle Epoque prestige cuvée remains one of the most coveted and collectible Champagnes in the world.",
    logo: "/images/pernod/45-brand-perrier-jouet-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/32-maison_belle_epoque.jpg",
    bottleImage: null,
    products: [
      {
        name: "Perrier-Jouët Grand Brut",
        description:
          "The house style — floral, fresh, and elegant with white peach, jasmine, and fine mousse.",
        image: null,
      },
      {
        name: "Perrier-Jouët Belle Epoque Blanc",
        description:
          "The iconic prestige cuvée — anemone-adorned bottle containing a masterwork of Chardonnay-led finesse.",
        image: null,
      },
      {
        name: "Perrier-Jouët Belle Epoque Rosé",
        description:
          "A Pinot Noir-rich prestige rosé of extraordinary complexity, red fruit, and floral grace.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Plymouth Gin",
    slug: "plymouth-gin",
    category: "Gin",
    tagline: "England's original port gin",
    description:
      "Plymouth Gin is a unique style of gin with Protected Geographical Indication status, produced exclusively at the Black Friars Distillery in Plymouth, England, since 1793.",
    story:
      "The Black Friars Distillery in Plymouth is the oldest working gin distillery in England, producing gin continuously since 1793 in a medieval Dominican monastery. Plymouth Gin holds the distinction of being the only gin with Protected Geographical Indication in England — it can only be produced within the city of Plymouth. The recipe uses seven botanicals including Dartmoor water and earthy root botanicals that give Plymouth a rounder, slightly earthier character than London Dry. Historically, Plymouth Gin was the gin of choice for the Royal Navy, adopted as the standard spirit for the Pink Gin cocktail drunk by officers throughout the British Empire.",
    logo: "/images/pernod/75-brand-plymouth-gin-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/11-beefeater_kv_958x1048_0.jpg",
    bottleImage: null,
    products: [
      {
        name: "Plymouth Original Strength",
        description:
          "The classic expression at 41.2% ABV — earthy, slightly sweet, with balanced juniper and citrus.",
        image: null,
      },
      {
        name: "Plymouth Navy Strength",
        description:
          "At 57% ABV — bold, intense, and perfectly suited to classic cocktails like the Pink Gin.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Powers",
    slug: "powers",
    category: "Irish Whiskey",
    tagline: "The water of life",
    description:
      "Powers is one of Ireland's oldest and most authentic whiskeys, a pot still Irish whiskey from the Midleton Distillery celebrated for its spicy, bold, and characterful style.",
    story:
      "Founded in Dublin in 1791 by James Power, the Powers distillery on Thomas Street was once the largest whiskey producer in Ireland. The brand pioneered the miniature bottle — the 'Baby Powers' — as a means of fighting illegal spirits sales in pubs, and this format became an enduring part of Irish drinking culture. Powers Gold Label is Ireland's best-selling pot still whiskey in the domestic market, prized for its full-bodied, spicy character from the high percentage of malted and unmalted barley in the mash. Powers' Three Swallow release marked a revival of the brand's premium credentials, earning widespread critical acclaim.",
    logo: "/images/pernod/76-brand-powers-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/27-jameson_distillery_bow_st_bar.jpg",
    bottleImage: null,
    products: [
      {
        name: "Powers Gold Label",
        description:
          "Ireland's favourite pot still whiskey — spicy, full-bodied, with green fruit and warming spice.",
        image: null,
      },
      {
        name: "Powers Three Swallow Release",
        description:
          "A premium pot still expression of exceptional richness, dried fruit, and long, spicy finish.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Rabbit Hole",
    slug: "rabbit-hole",
    category: "World Whiskies",
    tagline: "Curiosity-driven bourbon",
    description:
      "Rabbit Hole is a Louisville, Kentucky, distillery crafting imaginative small-batch bourbons and ryes that challenge conventions through unique grain recipes and distillery innovation.",
    story:
      "Founded by Kaveh Zamanian in Louisville, Kentucky, in 2012, Rabbit Hole was built around the philosophy of endless curiosity and the courage to challenge convention. The distillery creates unusually complex grain bills — including a four-grain bourbon mash and a malted wheat whiskey — that produce flavour profiles unlike anything else in American whiskey. Rabbit Hole's striking distillery in the NuLu neighbourhood of Louisville, with its floor-to-ceiling glass fermentation room, has become a landmark in the city's bourbon renaissance. Every expression reflects Zamanian's scientific background and genuine passion for pushing the boundaries of American whiskey.",
    logo: "/images/pernod/77-brand-rabbit-hole-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Rabbit Hole Dareringer Bourbon",
        description:
          "A Pedro Ximénez sherry cask finished straight bourbon with butterscotch, fig, and toasted oak.",
        image: null,
      },
      {
        name: "Rabbit Hole Cavehill Bourbon",
        description:
          "A four-grain bourbon including honey malt for a unique profile of floral sweetness and spice.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Ramazzotti",
    slug: "ramazzotti",
    category: "Liqueur & Bitters",
    tagline: "Milan's original amaro",
    description:
      "Ramazzotti is one of Italy's most storied amari, crafted in Milan since 1815 from a secret blend of 33 herbs and spices in a tradition maintained unchanged for over two centuries.",
    story:
      "Ausano Ramazzotti created his amaro in Milan in 1815, opening a booth at the Fiera di Sant'Ambrogio where he sold his herbal digestif from a distinctive square bottle. The recipe — a blend of 33 herbs and spices including sweet and bitter orange peel, star anise, and gentian — has remained secret and unchanged since its creation. Ramazzotti Amaro gained fame across Italy and eventually the world as the definitive Milanese digestive, beloved for its bittersweet balance and warming complexity. Today it remains one of the most authentic and historically significant amari produced in Italy.",
    logo: "/images/pernod/95-logo-ramazzotti_240.png",
    heroImage: "/images/pernod-lifestyle/31-midleton_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Ramazzotti Amaro",
        description:
          "The classic Italian amaro — bittersweet orange, herbs, and spice with a long, warming finish.",
        image: null,
      },
      {
        name: "Ramazzotti Aperitivo Rosato",
        description:
          "A lighter, rosé-coloured aperitivo style with blood orange and hibiscus for modern drinking.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Redbreast",
    slug: "redbreast",
    category: "Irish Whiskey",
    tagline: "Ireland's finest pot still",
    description:
      "Redbreast is universally acclaimed as the definitive Irish Single Pot Still whiskey, crafted at the Midleton Distillery with a depth, richness, and complexity unmatched in its category.",
    story:
      "Redbreast takes its name from the nickname given to pot still whiskey in 19th-century Dublin, where the bird was associated with the warm, comforting character of the spirit. First bottled in 1939, Redbreast has always been made using the uniquely Irish Single Pot Still method — a mash of both malted and unmalted barley distilled in large copper pot stills, producing the distinctive creamy, spicy, full-bodied character the style is known for. Matured in a combination of Oloroso sherry butts and ex-bourbon barrels, Redbreast 12 Year Old has been named World Whisky of the Year by multiple publications. The Redbreast range spans from the 12 Year Old to the rare Lustau Edition and the 27 Year Old, each one a masterpiece.",
    logo: "/images/pernod/78-brand-redbreast-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/27-jameson_distillery_bow_st_bar.jpg",
    bottleImage: null,
    products: [
      {
        name: "Redbreast 12 Year Old",
        description:
          "Ireland's benchmark pot still whiskey — luscious fruit, spice, and creamy sherry character.",
        image: null,
      },
      {
        name: "Redbreast 15 Year Old",
        description:
          "Greater maturity yields an even more complex expression of dried fruit, leather, and toasted nuts.",
        image: null,
      },
      {
        name: "Redbreast Lustau Edition",
        description:
          "Finished in first-fill Oloroso sherry casks from Lustau, adding extraordinary depth and richness.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Ricard",
    slug: "ricard",
    category: "Aperitif",
    tagline: "A taste of Marseille",
    description:
      "Ricard is France's number one spirit brand and the definitive pastis de Marseille, crafted since 1932 from natural Provençal star anise and liquorice root.",
    story:
      "Paul Ricard created his pastis in 1932 in Marseille, blending star anise from China with liquorice root and Provençal aromatic plants to create a spirit that captured the soul of southern France. Within a decade, Ricard had become the best-selling spirit in France — a position it has held for generations. The ritual of preparing Ricard — adding cold water to the amber liquid and watching it turn a milky, golden yellow — is one of France's most beloved drinking ceremonies, especially in the cafés and boulodrome courts of Provence. Ricard is not just a drink but a cultural institution, synonymous with conviviality, sunshine, and the French joie de vivre.",
    logo: "/images/pernod/46-brand-ricard-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/31-midleton_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Ricard Pastis",
        description:
          "The classic pastis de Marseille — star anise, liquorice, and herbs in perfect harmony.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Royal Salute",
    slug: "royal-salute",
    category: "Scotch Whisky",
    tagline: "A salute to royalty",
    description:
      "Royal Salute is the pinnacle of luxury Scotch whisky, created in 1953 to honour the coronation of Queen Elizabeth II, with every expression aged a minimum of 21 years.",
    story:
      "Royal Salute was created by Chivas Brothers in 1953 as a tribute to the coronation of Queen Elizabeth II, with the 21-year minimum age chosen to mirror the 21-gun salute fired in honour of royalty. Presented in hand-crafted Wade porcelain flagons inspired by the orb, sceptre, and sword of the Crown Jewels, the whisky exemplifies the art of blending the finest aged Scotch malts. The brand's ongoing connection with the world of polo — the sport of kings — reinforces its position at the pinnacle of luxury Scotch. Royal Salute's Snow Polo editions and ultra-rare 62 Gun Salute represent the very highest achievements of Scotch whisky craftsmanship.",
    logo: "/images/pernod/47-brand-royal-salute-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Royal Salute 21 Year Old",
        description:
          "The flagship — rich, complex, and regal with dried fruit, honey, and warming spice.",
        image: null,
      },
      {
        name: "Royal Salute 38 Year Old Stone of Destiny",
        description:
          "An ultra-premium expression of extraordinary depth and elegance from the oldest Scotch malts.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Royal Stag",
    slug: "royal-stag",
    category: "World Whiskies",
    tagline: "Seize the moment",
    description:
      "Royal Stag is India's second-largest selling whisky brand, a smooth blend of Scotch malts and Indian grain spirit that has resonated with consumers across the subcontinent since 1995.",
    story:
      "Launched by Seagram's in India in 1995, Royal Stag was crafted to offer Indian consumers a premium blended whisky experience that spoke to their aspirations. The whisky blends high-quality grain spirit produced in India with imported Scotch malt whiskies, creating a smooth, balanced profile with a gentle sweetness that suits the Indian palate and climate. Royal Stag's 'Make It Large' campaign featuring Bollywood stars and cricket heroes became one of India's most successful advertising platforms, turning the brand into a cultural phenomenon. Today Royal Stag sells tens of millions of cases per year, making it one of the most consumed whisky brands on the planet.",
    logo: "/images/pernod/96-royal-stag-logo-240.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage:
      "/images/bottles/brands/royal-stag/01-750ml_eye_front_bottle-png.jpg",
    products: [
      {
        name: "Royal Stag",
        description:
          "India's beloved blend — smooth, light, and approachable with vanilla and gentle malt sweetness.",
        image:
          "/images/bottles/brands/royal-stag/01-750ml_eye_front_bottle-png.jpg",
      },
      {
        name: "Royal Stag Barrel Select",
        description:
          "A premium expression with a greater proportion of aged Scotch malt and richer oak character.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Scapa",
    slug: "scapa",
    category: "Scotch Whisky",
    tagline: "The wild spirit of Orkney",
    description:
      "Scapa is a rare, ocean-influenced single malt Scotch from Orkney, Scotland's northernmost distillery, producing a uniquely smooth, maritime whisky unlike any other.",
    story:
      "Situated on the remote Orkney Islands, the Scapa Distillery sits above Scapa Flow — the legendary naval anchorage where the German High Seas Fleet was scuttled in 1919. The distillery's unique Lomond wash still produces a heavier, more full-bodied spirit than typical Scottish stills, which the cold Orcadian climate then tempers into a remarkably smooth and approachable malt. Sea breezes, dramatic tides, and the extreme northern latitude all contribute to Scapa's distinctive character — slightly salty, floral, and peacefully maritime. As one of only two distilleries on Orkney, Scapa produces tiny quantities of exceptional whisky that remains one of the single malt world's best-kept secrets.",
    logo: "/images/pernod/79-brand-scapa-logo-240px_0.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Scapa Skiren",
        description:
          "A no-age-statement single malt matured exclusively in first-fill American oak, smooth and peachy.",
        image: null,
      },
      {
        name: "Scapa Glansa",
        description:
          "A peated expression finished in Islay whisky barrels for a maritime, lightly smoked character.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Seagram's Gin",
    slug: "seagrams-gin",
    category: "Gin",
    tagline: "America's favourite gin",
    description:
      "Seagram's Extra Dry Gin is the best-selling gin in the United States, a smooth, light American-style gin crafted for easy mixing and broad, approachable appeal.",
    story:
      "Seagram's Extra Dry Gin has been produced in the United States since 1939, growing to become the country's most popular gin by volume. The spirit uses a lighter botanical blend than traditional London Dry gins — with a gentler juniper expression and subtle citrus notes — making it highly accessible and perfect for classic American gin cocktails. Seagram's pioneered the concept of 'gin and juice' mixability, becoming a staple of American bars and households across generations. The brand's consistent quality and value positioning have kept it at the top of the American gin market for over eight decades.",
    logo: "/images/pernod/97-brand-seagrams-gin-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/11-beefeater_kv_958x1048_0.jpg",
    bottleImage:
      "/images/bottles/brands/seagrams-gin/00-brand-seagrams-gin-packshot-1280px-png.jpg",
    products: [
      {
        name: "Seagram's Extra Dry Gin",
        description:
          "America's best-selling gin — smooth and light with subtle juniper, citrus, and spice.",
        image:
          "/images/bottles/brands/seagrams-gin/00-brand-seagrams-gin-packshot-1280px-png.jpg",
      },
      {
        name: "Seagram's Lime Twisted Gin",
        description:
          "A flavoured expression with natural lime for an even more refreshing, citrus-forward mix.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Secret Speyside",
    slug: "secret-speyside",
    category: "Scotch Whisky",
    tagline: "The hidden gem of Speyside",
    description:
      "Secret Speyside is an exclusive single malt Scotch whisky from an undisclosed Speyside distillery, offering connoisseurs a rare opportunity to explore the region's character without the brand name.",
    story:
      "As part of Pernod Ricard's portfolio of single malt expressions, Secret Speyside draws on the outstanding quality of malts produced within the famous Speyside region of Scotland. The tradition of 'secret' or unnamed distillery expressions honours the long practice of whisky merchants offering quality single malts without identifying the source — allowing the whisky to speak purely for itself. Speyside's concentration of outstanding distilleries makes any expression from the region a potential discovery of remarkable depth, fruit, and finesse. Secret Speyside invites the explorer in every whisky lover to focus on flavour above reputation.",
    logo: null,
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Secret Speyside",
        description:
          "An undisclosed Speyside single malt with classic regional notes of honey, orchard fruit, and vanilla.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Smooth Ambler",
    slug: "smooth-ambler",
    category: "World Whiskies",
    tagline: "West Virginia's craft distillery",
    description:
      "Smooth Ambler is an award-winning craft distillery from Maxwelton, West Virginia, producing small-batch American whiskies of exceptional quality in the Appalachian highlands.",
    story:
      "Founded in 2009 in the mountains of West Virginia, Smooth Ambler Spirits built its reputation on producing honest, quality-driven American whiskey in a region with deep distilling roots. The distillery's Big Level range uses locally grown grains and Appalachian water, while the Old Scout series sources exceptional aged barrels from larger producers to offer rare quality at accessible prices. Smooth Ambler's Contradiction — a blend of own-distilled and sourced whiskies — is one of the most inventive expressions in the American whiskey category. The distillery is a champion of West Virginia's distilling renaissance and American craft whiskey at its most genuine.",
    logo: "/images/pernod/80-brand-smooth-ambler-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Smooth Ambler Old Scout Bourbon",
        description:
          "A sourced American straight bourbon of exceptional quality — caramel, vanilla, and baking spice.",
        image: null,
      },
      {
        name: "Smooth Ambler Contradiction",
        description:
          "A unique blend of own-distilled and sourced whiskies for a complex, multi-layered profile.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Something Special",
    slug: "something-special",
    category: "Scotch Whisky",
    tagline: "Scotland's gift to the world",
    description:
      "Something Special is a premium blended Scotch whisky of longstanding heritage, particularly beloved in Latin America for its smooth, approachable character and elegant presentation.",
    story:
      "Something Special has been crafted by the Chivas Brothers since the early 20th century, originally as a premium blend for export markets. The whisky found its spiritual home in Latin America — particularly Venezuela and Colombia — where its smooth, balanced character and aspirational positioning made it the Scotch of choice for generations of discerning consumers. The blend draws on carefully selected Highland and Speyside malts combined with lighter grain whiskies to create a profile of fruit, honey, and gentle spice. Something Special remains a symbol of quality and occasion for its loyal fans across the Americas.",
    logo: "/images/pernod/98-brand-something-special-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Something Special 12 Year Old",
        description:
          "A smooth, elegant blend of aged Scotch malts with honey, vanilla, and light fruit notes.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Spot Whiskeys",
    slug: "spot-whiskeys",
    category: "Irish Whiskey",
    tagline: "The original pot still range",
    description:
      "The Spot Whiskeys are Ireland's most historic single pot still whiskey range, tracing their origins to the Mitchell & Son wine merchants in Dublin who marked their casks with coloured spots.",
    story:
      "The Spot Whiskeys — Yellow Spot, Green Spot, Red Spot, and Blue Spot — are among Ireland's most cherished whiskeys, with a heritage stretching back to 1805 when the Mitchell & Son wine merchants began laying down casks of pot still whiskey at the Jameson Distillery in Bow Street, Dublin. Each expression takes its name from the coloured spot painted on the cask to identify the age and character of the whiskey within. Green Spot, the youngest and most widely available, is a benchmark of the Irish single pot still style — creamy, spicy, and full of green orchard fruit. The range represents both the history and the brilliant future of Ireland's most distinctive whiskey tradition.",
    logo: "/images/pernod/54-spot_whiskeys.png",
    heroImage: "/images/pernod-lifestyle/27-jameson_distillery_bow_st_bar.jpg",
    bottleImage: null,
    products: [
      {
        name: "Green Spot",
        description:
          "The classic expression — fresh orchard fruit, green barley, and warming pot still spice.",
        image: null,
      },
      {
        name: "Yellow Spot 12 Year Old",
        description:
          "Finished in Malaga casks for a richer, more complex pot still with tropical fruit and cream.",
        image: null,
      },
      {
        name: "Red Spot 15 Year Old",
        description:
          "Matured in Marsala wine casks for exceptional richness — dried cherry, dark chocolate, and spice.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Suze",
    slug: "suze",
    category: "Aperitif",
    tagline: "The wild bitterness of gentian",
    description:
      "Suze is a distinctive French bittersweet aperitif made from wild gentian root harvested from the Massif Central, celebrated for its unique earthy bitterness and golden colour.",
    story:
      "Created in 1889 by Fernand Moureaux, Suze draws on wild gentian root — the most bitter plant known to botanists — harvested from the volcanic highlands of the Massif Central in France. The root macerates in neutral spirit and wine to extract its extraordinary bitterness, which is then balanced with citrus peel and alpine herbs. Suze became a favourite in Parisian cafés in the early 20th century and was immortalised when Pablo Picasso featured a Suze bottle in his 1912 collage 'Verre et bouteille de Suze'. Today Suze is experiencing a global renaissance as bartenders rediscover its unique power in cocktails from the White Negroni to the Petit Suze.",
    logo: "/images/pernod/81-brand-suze-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/31-midleton_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "Suze Saveur d'Autrefois",
        description:
          "The original gentian aperitif — earthy, bittersweet, with citrus peel and alpine herbs.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "TX",
    slug: "tx",
    category: "World Whiskies",
    tagline: "Texas-born, weather-aged",
    description:
      "TX is a Texas whiskey crafted by Firestone & Robertson Distilling in Fort Worth, aged in the extreme heat and cold of the Texas climate for unusually rapid and complex maturation.",
    story:
      "Firestone & Robertson Distilling Co. was founded in Fort Worth, Texas, in 2010 with the ambition of producing the finest Texas whiskey in the world. The extreme Texas climate — with summer temperatures exceeding 40°C and dramatic seasonal swings — means the whiskey interacts with the barrel at a rate five to ten times faster than in Scotland or Kentucky, creating remarkable complexity in a short time. TX Blended Whiskey uses a mash bill of Texas winter wheat, rye, corn, and malted barley, producing a smooth, complex spirit with notes of caramel, cinnamon, and toffee. The brand has become a champion of the Texas craft spirits movement and a rising star in the world of American whiskey.",
    logo: "/images/pernod/83-brand-tx-logo-240px_0.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage: null,
    products: [
      {
        name: "TX Blended Whiskey",
        description:
          "A distinctive Texas blend — warm caramel, cinnamon, and toasted wheat from extreme climate ageing.",
        image: null,
      },
      {
        name: "TX Straight Bourbon",
        description:
          "A small-batch Texas bourbon of growing acclaim — rich vanilla, dark cherry, and lingering spice.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "The Deacon",
    slug: "the-deacon",
    category: "Scotch Whisky",
    tagline: "Smooth Scotch for sharing",
    description:
      "The Deacon is a smooth, approachable blended Scotch whisky crafted for convivial sharing, named after Deacon William Brodie — the inspiration behind Robert Louis Stevenson's Jekyll and Hyde.",
    story:
      "Named after Deacon William Brodie — the respected Edinburgh city councillor by day and notorious burglar by night who inspired Stevenson's The Strange Case of Dr Jekyll and Mr Hyde — The Deacon celebrates the dual nature of human character. The blend combines Highland malts and grain whiskies to create a smooth, easy-drinking Scotch with a personality as approachable as it is intriguing. The whisky is designed for sharing and conviviality, reflecting the Deacon's legendary social skills and charisma. The Deacon offers genuine Scotch quality at an accessible price for those who appreciate good whisky without pretension.",
    logo: null,
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage:
      "/images/bottles/brands/deacon/01-packshot_the_deacon-png.jpg",
    products: [
      {
        name: "The Deacon Blended Scotch",
        description:
          "A smooth, accessible blend with vanilla, light fruit, and a gently warming finish.",
        image:
          "/images/bottles/brands/deacon/01-packshot_the_deacon-png.jpg",
      },
    ],
    availableInIndia: false,
  },
  {
    name: "The Glenlivet",
    slug: "the-glenlivet",
    category: "Scotch Whisky",
    tagline: "The original Speyside single malt",
    description:
      "The Glenlivet is the founding single malt of Speyside and the most popular single malt Scotch in the world, celebrated for its floral, fruity, and elegant character since 1824.",
    story:
      "In 1824, George Smith became the first distiller in the Scottish Highlands to legally register his distillery under the Excise Act, establishing The Glenlivet as the original legal Scotch whisky. Located in the remote Livet valley in Speyside, the distillery's use of the cold, clear waters of the Josie's Well and traditional copper pot stills creates the signature smooth, floral, and fruity profile that has made it the benchmark of the Speyside style. The 12 Year Old remains the world's best-selling single malt Scotch, while expressions like The Glenlivet 21 Year Old Archive demonstrate the extraordinary potential of aged Speyside whisky. Every bottle carries the legacy of the man who helped end illicit distillation and establish Scotland's most celebrated whisky region.",
    logo: "/images/pernod/48-the-glenlivet_logo_240.png",
    heroImage: "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
    bottleImage:
      "/images/bottles/brands/the-glenlivet/01-the_glenlivet_1280-png.jpg",
    products: [
      {
        name: "The Glenlivet 12 Year Old",
        description:
          "The world's best-selling single malt — floral, fruity, and smooth with vanilla and pear.",
        image:
          "/images/bottles/brands/the-glenlivet/01-the_glenlivet_1280-png.jpg",
      },
      {
        name: "The Glenlivet 18 Year Old",
        description:
          "A more complex expression with dried fruit, spice, and a longer, richly satisfying finish.",
        image: null,
      },
      {
        name: "The Glenlivet Founder's Reserve",
        description:
          "A smooth, approachable expression honouring George Smith's original recipe, finished in American oak.",
        image: null,
      },
    ],
    availableInIndia: true,
  },
  {
    name: "Ungava",
    slug: "ungava",
    category: "Gin",
    tagline: "Canada's wild Arctic gin",
    description:
      "Ungava is a bold, distinctly Canadian premium gin made using six rare botanicals hand-harvested from the subarctic tundra of Quebec's Ungava Peninsula.",
    story:
      "Named after the remote Ungava Peninsula in northern Quebec, this extraordinary gin is made using six botanicals that can only be found growing in Canada's subarctic region: Nordic juniper, wild rose hips, cloudberry, Labrador tea, crowberry, and Arctic blend. Harvested by hand during the brief Arctic summer when the tundra bursts into bloom, these botanicals give Ungava its unmistakable golden yellow colour and complex, slightly sweet flavour profile. The gin is distilled in a traditional pot still in the Eastern Townships of Quebec and has won multiple international awards for its unique character. Ungava is a celebration of Canada's extraordinary natural wilderness and the craft of the distillers who call it home.",
    logo: "/images/pernod/84-brand-ungava-logo-240px.png",
    heroImage: "/images/pernod-lifestyle/11-beefeater_kv_958x1048_0.jpg",
    bottleImage: null,
    products: [
      {
        name: "Ungava Premium Canadian Gin",
        description:
          "A distinctive golden gin with wild cloudberry, rose hip, and subarctic botanical complexity.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
  {
    name: "Wyborowa",
    slug: "wyborowa",
    category: "Vodka",
    tagline: "Poland's rye vodka excellence",
    description:
      "Wyborowa is one of Poland's oldest and most respected vodka brands, crafted from single-estate rye at the Poznań distillery for a pure, slightly spicy, and smooth character.",
    story:
      "Wyborowa — meaning 'exquisite' in Polish — has been produced since 1927 and is widely considered one of the world's most authentic rye vodkas. The brand pioneered the concept of the single-estate vodka, sourcing all its rye from one farm to ensure complete traceability and consistent flavour. Distilled in Poznań at one of Poland's most venerable distilleries, Wyborowa delivers a clean, smooth spirit with the characteristic rye spice and slight earthiness that defines the Polish vodka tradition. Its elegant bottle and storied heritage have made it a benchmark for quality in a category defined by purity and craft.",
    logo: "/images/pernod/99-logo-wyborowa-250-new.png",
    heroImage: "/images/pernod/05-h78a1974.jpg",
    bottleImage: null,
    products: [
      {
        name: "Wyborowa Classic",
        description:
          "A clean, smooth Polish rye vodka with delicate spice and a long, soft finish.",
        image: null,
      },
      {
        name: "Wyborowa Exquisite",
        description:
          "A single-estate premium expression with even greater purity and a richer, creamier texture.",
        image: null,
      },
    ],
    availableInIndia: false,
  },
];
