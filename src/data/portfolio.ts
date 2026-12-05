export interface ProjectItem {
  slug: string;
  title: string;
  category: "Graphic Design" | "Branding" | "UI / UX Design" | "Web Design";
  description: string;
  image: string;
  gradient: string;
  featured: boolean;
  year: string;
  industry: string;
  client: string;
  duration: string;
  problem: string;
  solution: string;
  challenge: string;
  summary: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  bullets: string[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  initials: string;
}

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: "Insights" | "Tutorials";
  date: string;
  excerpt: string;
  image: string;
  gradient: string;
  mostViewed?: boolean;
  sections: BlogSection[];
}

export interface JourneyItem {
  role: string;
  company: string;
  period: string;
}

export interface TechTool {
  name: string;
  badge: string;
  description: string;
}

export const siteConfig = {
  brandName: "Taha Bchir",
  fullName: "TAHA BCHIR",
  heroLeftWord: "GRAPHIC",
  heroRightWord: "DESIGNER",
  heroSubtitle:
    "Infographiste • Prépresse • Print — Kairouan,Tunisia",
  availabilityText: "Available for work",
  email: "taha.bchir@horizon-university.tn",
  phone: "+216 50 936 050",
  copyright: "© Copyright 2026. All Rights Reserved by Taha Bchir",
  creditName: "Taha Bchir",
  portraitImage: "/images/portrait.jpg",
  workspaceImage: "/images/workspace.jpg",
  aboutSummary:
    "Infographiste avec 3 ans d'expérience en imprimerie (BM Print) et freelance depuis 2019. Je conçois et mets en page des supports imprimés (cartes de visite, flyers, affiches, CV) et prépare les fichiers pour l'impression avec rigueur et sens du détail.",
  aboutBioExtended: [
    "Créatif, rigoureux et attentif aux délais, j'ai l'habitude de collaborer avec des clubs (Microsoft Tech Club, JCI Kairouan), des associations, des festivals et l'administration (30e cérémonie de l'ISET Sfax).",
    "Diplômé en Technologies de l'Informatique à l'ISET Sfax et actuellement en Master Professionnel DevOps à Horizon School Sousse, j'allie maîtrise print/prépresse (Photoshop, Illustrator, InDesign) et culture technique.",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Taha-bchir" },
    { label: "Instagram", href: "https://www.instagram.com/taha_bchir/" },
    {
      label: "Portfolio",
      href: "https://tahabchir-portfolio-qan6kq964-tahabchir9-gmailcoms-projects.vercel.app/",
    },
  ],
};

export const stats = [
  { target: 3, suffix: " ans", label: "En imprimerie (BM Print)" },
  { target: 7, suffix: " ans", label: "Expérience Freelance" },
  { target: 3, suffix: "", label: "Éditions Festival du Mouled" },
];

export const services: ServiceItem[] = [
  {
    id: "print-prepresse",
    number: "1.",
    title: "PRINT & PRÉPRESSE",
    bullets: [
      "Conception de cartes de visite, flyers, affiches et CV",
      "Préparation fichiers impression : formats, fonds perdus, résolution",
      "Gestion des profils couleur CMJN et contrôle prépresse",
      "Validation maquettes et respect des délais avec l'atelier",
    ],
  },
  {
    id: "branding",
    number: "2.",
    title: "IDENTITÉ VISUELLE & BRANDING",
    bullets: [
      "Création de logos et identités visuelles complètes",
      "Supports de communication print et numériques",
      "Chartes graphiques, typographie et palettes couleur",
      "Gestion autonome : brief, propositions, corrections, livraison",
    ],
  },
  {
    id: "evenementiel",
    number: "3.",
    title: "ÉVÉNEMENTIEL & ASSOCIATIF",
    bullets: [
      "Affiches, banderoles et flyers pour festivals (Mouled, Faskeia)",
      "Invitations, programmes et visuels de cérémonies officielles",
      "Supports visuels pour clubs (Microsoft Tech Club, JCI Kairouan)",
      "Déclinaisons réseaux sociaux et signalétique événementielle",
    ],
  },
  {
    id: "edition",
    number: "4.",
    title: "MISE EN PAGE & ÉDITION",
    bullets: [
      "Mise en page professionnelle sous Adobe InDesign",
      "Programmes, brochures, catalogues et rapports",
      "CV modernes et percutants sur mesure",
      "Supports bureautiques et présentations (Word, Excel, PowerPoint)",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "festival-du-mouled",
    title: "FESTIVAL DU MOULED (3 ÉDITIONS)",
    category: "Graphic Design",
    description:
      "Conception des affiches officielles, banderoles grand format et flyers pour les 3 dernières éditions du festival.",
    image: "/images/uploaded-projects/mouled.png",
    gradient: "linear-gradient(135deg, #2b1d1b 0%, #6d2e1b 50%, #1d2219 100%)",
    featured: true,
    year: "2023–2025",
    industry: "Culture & Événementiel",
    client: "Festival du Mouled",
    duration: "3 Éditions",
    problem:
      "Le festival avait besoin d'une identité visuelle forte et cohérente sur 3 éditions consécutives, déclinable en affiches urbaines, banderoles et flyers.",
    solution:
      "Création d'un système graphique festif et lisible, préparé aux normes prépresse (fonds perdus, profils couleur CMJN, haute résolution).",
    challenge:
      "Allier richesse culturelle et hiérarchie typographique claire pour des supports grand format vus à distance.",
    summary:
      "Livraison complète de tous les supports print et digitaux dans le respect strict des délais d'impression.",
  },
  {
    slug: "festival-de-la-faskeia-kairouan",
    title: "FESTIVAL DE LA FASKEIA, KAIROUAN",
    category: "Branding",
    description:
      "Identité visuelle, affiches, banderoles et supports imprimés pour le Festival de la Faskeia à Kairouan.",
    image: "/images/uploaded-projects/faskeya.png",
    gradient: "linear-gradient(135deg, #1f1719 0%, #5e2420 55%, #161618 100%)",
    featured: true,
    year: "2024",
    industry: "Événementiel & Patrimoine",
    client: "Festival de la Faskeia",
    duration: "4 semaines",
    problem:
      "Valoriser le patrimoine local de Kairouan à travers une communication visuelle moderne et impactante.",
    solution:
      "Direction artistique épurée mêlant typographie affirmée et déclinaisons print (affiches, flyers, banderoles).",
    challenge:
      "Garantir une parfaite fidélité colorimétrique entre les maquettes écran et les tirages grand format.",
    summary:
      "Ensemble des supports validés dès la première présentation et déployés sur l'ensemble du site du festival.",
  },
  {
    slug: "30e-ceremonie-iset-sfax",
    title: "30E CÉRÉMONIE DE L'ISET SFAX",
    category: "UI / UX Design",
    description:
      "Conception du programme officiel, des affiches et des invitations pour l'administration de l'ISET Sfax.",
    image: "/images/uploaded-projects/ISET.png",
    gradient: "linear-gradient(135deg, #161b18 0%, #27342a 50%, #141416 100%)",
    featured: true,
    year: "2026",
    industry: "Administration & Éducation",
    client: "ISET Sfax",
    duration: "3 semaines",
    problem:
      "L'administration souhaitait des supports institutionnels élégants et structurés pour célébrer la 30e cérémonie.",
    solution:
      "Mise en page soignée sous InDesign du programme officiel, des cartons d'invitation et des affiches de signalétique.",
    challenge:
      "Respecter les contraintes protocolaires tout en apportant une touche contemporaine et lisible.",
    summary:
      "Supports imprimés et distribués à l'ensemble des invités, enseignants et partenaires officiels.",
  },
  {
    slug: "microsoft-tech-club-jci-kairouan",
    title: "MICROSOFT TECH CLUB & JCI KAIROUAN",
    category: "Branding",
    description:
      "Création d'affiches, visuels d'événements et supports de communication print & numériques (2023–2026).",
    image: "/images/uploaded-projects/jci-microsoft.png",
    gradient: "linear-gradient(135deg, #121214 0%, #2c2d33 50%, #0e0e10 100%)",
    featured: true,
    year: "2023–2026",
    industry: "Clubs & Associations",
    client: "MTC & JCI Kairouan",
    duration: "Continu",
    problem:
      "Assurer une présence visuelle régulière, dynamique et professionnelle pour les conférences, ateliers et actions associatives.",
    solution:
      "Production rapide d'affiches, bannières réseaux sociaux et supports imprimés adaptés à chaque événement.",
    challenge:
      "Maintenir la cohérence des chartes graphiques tout en renouvelant les visuels à chaque édition.",
    summary:
      "Plusieurs dizaines de visuels livrés entre 2023 et 2026, contribuant à la visibilité des événements.",
  },
  {
    slug: "pantone-very-peri-poster-design",
    title: "PANTONE VERY PERI POSTER DESIGN",
    category: "Graphic Design",
    description:
      "Experimental editorial poster series celebrating color vibrancy, kinetic type, and layered grids.",
    image: "/images/uploaded-projects/mouled.png",
    gradient: "linear-gradient(135deg, #221f3d 0%, #4b4394 55%, #191825 100%)",
    featured: false,
    year: "2024",
    industry: "Editorial / Print",
    client: "ColorLab Collective",
    duration: "3 weeks",
    problem:
      "Create a collectible limited-edition poster series highlighting seasonal color psychology for design studios.",
    solution:
      "Combined oversized condensed headlines with translucent geometric overlays and tactile grain textures.",
    challenge:
      "Translating vibrant screen luminescence onto textured archival print stock.",
    summary:
      "All 500 numbered prints sold out within 48 hours of release.",
  },
  {
    slug: "intenza-brand-boutique-e-gift-card-design",
    title: "INTENZA BRAND BOUTIQUE E-GIFT CARD DESIGN",
    category: "Branding",
    description:
      "Luxury digital gifting experience and bespoke packaging suite for a contemporary boutique.",
    image: "/images/uploaded-projects/faskeya.png",
    gradient: "linear-gradient(135deg, #27211d 0%, #4f3d30 55%, #181615 100%)",
    featured: false,
    year: "2024",
    industry: "Retail / Luxury",
    client: "Intenza Boutique",
    duration: "4 weeks",
    problem:
      "Intenza's digital gift cards felt transactional and disconnected from their elevated in-store unboxing experience.",
    solution:
      "Designed animated digital gift cards, personalized greeting templates, and embossed physical sleeves.",
    challenge:
      "Delivering a luxury feel within strict email-client and wallet-pass layout constraints.",
    summary:
      "Holiday e-gift card revenue grew by 44% year-over-year following the rollout.",
  },
  {
    slug: "vistahaven",
    title: "VISTAHAVEN",
    category: "Web Design",
    description:
      "Immersive property showcase and booking flagship for bespoke coastal retreats.",
    image: "/images/uploaded-projects/ISET.png",
    gradient: "linear-gradient(135deg, #162326 0%, #28464d 55%, #121719 100%)",
    featured: false,
    year: "2025",
    industry: "Hospitality",
    client: "VistaHaven",
    duration: "7 weeks",
    problem:
      "High-net-worth travelers struggled to compare architectural villas on VistaHaven's outdated legacy portal.",
    solution:
      "Built an editorial Framer & web flagship featuring full-bleed property galleries, interactive amenity maps, and instant inquiry flows.",
    challenge:
      "Keeping rich photography crisp while preserving sub-second page transitions on mobile connections.",
    summary:
      "Direct villa booking inquiries increased 2.4x within two months of launch.",
  },
  {
    slug: "innovatetech-identity-rollout",
    title: "INNOVATETECH IDENTITY ROLLOUT",
    category: "Branding",
    description:
      "Complete brand refresh, UI system, and investor deck suite for an AI infrastructure startup.",
    image: "/images/uploaded-projects/jci-microsoft.png",
    gradient: "linear-gradient(135deg, #191c24 0%, #2e384d 55%, #121318 100%)",
    featured: false,
    year: "2025",
    industry: "SaaS / AI",
    client: "InnovateTech",
    duration: "6 weeks",
    problem:
      "Following their Series A, InnovateTech outgrew their early hackathon branding and needed enterprise credibility.",
    solution:
      "Delivered a crisp geometric identity, modular marketing site system, and technical diagram language.",
    challenge:
      "Communicating complex distributed infrastructure clearly to both developers and executive buyers.",
    summary:
      "Enabled a unified product launch that doubled enterprise demo signups in Q1.",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    name: "John Harris",
    role: "Marketing Director",
    initials: "JH",
    quote:
      "Duncan transformed our digital presence from top to bottom. His eye for typography and interaction made our launch feel worlds ahead of competitors.",
  },
  {
    name: "Michael Lee",
    role: "Product Manager",
    initials: "ML",
    quote:
      "Working with Duncan felt effortless. He translates ambiguous product goals into clean, intuitive flows faster than anyone we've partnered with.",
  },
  {
    name: "Sarah Johnson",
    role: "CEO",
    initials: "SJ",
    quote:
      "Our conversion rate jumped immediately after launching the redesigned experience. Every animation and section has a clear purpose.",
  },
  {
    name: "Laura Bennett",
    role: "Small Business Owner",
    initials: "LB",
    quote:
      "From brand identity to the final responsive website, Duncan delivered beyond expectations and kept communication transparent at every milestone.",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "faq-1",
    number: "1.",
    question: "WHAT SERVICES DO YOU OFFER?",
    answer:
      "I specialize in UI/UX design, responsive web design & Framer/Next.js development, graphic design, and full brand identity systems for startups and growing businesses.",
  },
  {
    id: "faq-2",
    number: "2.",
    question: "HOW DOES THE DESIGN PROCESS WORK?",
    answer:
      "Every engagement follows five clear stages: Research & Strategy, Concept & Ideation, Feedback & Refinement, Testing & Optimization, and Launch & Delivery—with weekly check-ins throughout.",
  },
  {
    id: "faq-3",
    number: "3.",
    question: "HOW LONG DOES A PROJECT USUALLY TAKE?",
    answer:
      "Most landing pages and brand refreshes take 3–4 weeks, while full multi-page websites or product UI/UX sprints typically span 6–10 weeks depending on scope.",
  },
  {
    id: "faq-4",
    number: "4.",
    question: "WHAT DO I NEED TO PROVIDE BEFORE STARTING A PROJECT?",
    answer:
      "A brief overview of your goals, target audience, any existing brand assets or copy, and examples of sites or products you admire. Don't worry if it's rough—we refine it together during discovery.",
  },
  {
    id: "faq-5",
    number: "5.",
    question: "DO YOU OFFER REVISIONS?",
    answer:
      "Yes! Every milestone includes dedicated revision rounds so we can fine-tune layout, copy, and interactions until you're 100% confident in the result.",
  },
  {
    id: "faq-6",
    number: "6.",
    question: "HOW DO I GET STARTED?",
    answer:
      "Fill out the contact form below or send me an email with a quick note about your project and timeline. I'll reply within 24 hours to schedule a short intro call.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-streamline-your-design-workflow",
    title: "HOW TO STREAMLINE YOUR DESIGN WORKFLOW",
    category: "Tutorials",
    date: "Apr 27, 2025",
    mostViewed: true,
    excerpt:
      "Practical systems, component naming habits, and handoff rituals that cut design-to-production time in half.",
    image: "/images/workspace.jpg",
    gradient: "linear-gradient(135deg, #1d211b 0%, #343d2c 55%, #161618 100%)",
    sections: [
      {
        heading: "01. START WITH SEMANTIC TOKENS",
        paragraphs: [
          "Before drawing a single card or button, define your background, surface, border, and accent tokens. When both dark and light themes share the same semantic names, switching contexts becomes effortless.",
        ],
      },
      {
        heading: "02. BUILD MODULAR SECTION PATTERNS",
        paragraphs: [
          "Group repeated hero blocks, stat counters, and accordion rows into reusable primitives rather than duplicating layers across pages.",
        ],
      },
      {
        heading: "03. PROTOTYPE MOTION EARLY",
        paragraphs: [
          "Test scroll behavior and hover states directly in code or interactive prototypes early so visual polish and usability evolve together.",
        ],
      },
      {
        heading: "04. KEEP ASSET LIBRARIES CLEAN",
        paragraphs: [
          "Standardize aspect ratios, border radii, and image compression pipelines so every case study loads fast and looks cohesive.",
        ],
      },
      {
        heading: "05. DOCUMENT DECISIONS AS YOU GO",
        paragraphs: [
          "Short inline notes about why a pattern exists save hours of back-and-forth during development handoff and future iterations.",
        ],
      },
    ],
  },
  {
    slug: "5-design-trends-that-will-define-2025",
    title: "5 DESIGN TRENDS THAT WILL DEFINE 2025",
    category: "Insights",
    date: "Apr 30, 2025",
    excerpt:
      "From expressive condensed typography to tactile 3D scroll choreography, here's what's shaping modern web design.",
    image: "/images/blog-trends-2024.jpg",
    gradient: "linear-gradient(135deg, #231c1e 0%, #4d2e29 55%, #17171a 100%)",
    sections: [
      {
        heading: "01. HIGH-CONTRAST CONDENSED DISPLAY TYPE",
        paragraphs: [
          "Oversized uppercase display fonts paired with ultra-clean geometric sans-serif body text create instant editorial authority without clutter.",
        ],
      },
      {
        heading: "02. SCROLL-CHOREOGRAPHED STORYTELLING",
        paragraphs: [
          "Sticky card stacks, perspective flips, and subtle parallax turn passive scrolling into a tactile narrative.",
        ],
      },
      {
        heading: "03. ELECTRIC ACCENTS ON DEEP CHARCOAL",
        paragraphs: [
          "Warm obsidian backgrounds paired with sharp lime or indigo accents maximize readability while giving calls-to-action unmistakable energy.",
        ],
      },
      {
        heading: "04. BENTO GRID SOCIAL PROOF",
        paragraphs: [
          "Mixing client quotes with bold numeric outcome tiles breaks visual monotony and makes metrics scannable at a glance.",
        ],
      },
      {
        heading: "05. ADAPTIVE FLOATING NAVIGATION",
        paragraphs: [
          "Compact floating pills that adapt to scroll direction keep navigation accessible without stealing vertical screen space.",
        ],
      },
    ],
  },
  {
    slug: "the-power-of-typography-in-web-design",
    title: "THE POWER OF TYPOGRAPHY IN WEB DESIGN",
    category: "Insights",
    date: "Apr 19, 2025",
    excerpt:
      "Why pairing bold display voices with restrained body scales creates effortless visual hierarchy.",
    image: "/images/uploaded-projects/faskeya.png",
    gradient: "linear-gradient(135deg, #1b1922 0%, #372d4a 55%, #141418 100%)",
    sections: [
      {
        heading: "01. ESTABLISH CLEAR SCALE CONTRAST",
        paragraphs: [
          "Jumping boldly between display headers and 18px body text removes ambiguity about where the eye should land first.",
        ],
      },
      {
        heading: "02. USE WEIGHT AND CASE INTENTIONALLY",
        paragraphs: [
          "Uppercase display lines create structural anchors, while light-weight Inter paragraphs keep long-form reading relaxed.",
        ],
      },
      {
        heading: "03. TABULAR NUMERALS FOR METRICS",
        paragraphs: [
          "Always enable tabular figures on animated stat counters so digits never jitter horizontally while counting up.",
        ],
      },
      {
        heading: "04. RESPECT LINE LENGTH",
        paragraphs: [
          "Keeping prose columns between 55 and 70 characters preserves reading rhythm across desktop viewports.",
        ],
      },
      {
        heading: "05. LET WHITESPACE FRAME THE TYPE",
        paragraphs: [
          "Generous padding around headings lets strong letterforms breathe and reduces reliance on heavy boxes.",
        ],
      },
    ],
  },
  {
    slug: "the-role-of-color-psychology-in-branding",
    title: "THE ROLE OF COLOR PSYCHOLOGY IN BRANDING",
    category: "Insights",
    date: "Apr 10, 2025",
    excerpt:
      "How intentional accent palettes shape emotional perception across dark and light digital environments.",
    image: "/images/uploaded-projects/ISET.png",
    gradient: "linear-gradient(135deg, #1a2124 0%, #2a424a 55%, #141618 100%)",
    sections: [
      {
        heading: "01. ONE HERO ACCENT IS ENOUGH",
        paragraphs: [
          "Reserving a single vibrant accent color for actions, badges, and key numbers makes every interactive moment pop.",
        ],
      },
      {
        heading: "02. DESIGN FOR DUAL THEMES EARLY",
        paragraphs: [
          "Electric lime thrives on deep charcoal, while crisp indigo brings balance and contrast to pure white surfaces.",
        ],
      },
      {
        heading: "03. TEST CONTRAST RIGOROUSLY",
        paragraphs: [
          "High-energy accents should always pair with deep dark ink or crisp white ink so buttons remain legible everywhere.",
        ],
      },
      {
        heading: "04. USE NEUTRALS TO CALM THE STAGE",
        paragraphs: [
          "Soft grays and subtle hairline dividers keep complex sections organized without competing with photography.",
        ],
      },
      {
        heading: "05. CONSISTENCY BUILDS RECOGNITION",
        paragraphs: [
          "Repeating your brand's signature color in subtle moments—like active nav pills and custom cursors—cements recall.",
        ],
      },
    ],
  },
  {
    slug: "mastering-ui-ux-design-key-principles-for-success",
    title: "MASTERING UI/UX DESIGN: KEY PRINCIPLES FOR SUCCESS",
    category: "Tutorials",
    date: "Apr 02, 2025",
    excerpt:
      "Core usability heuristics, feedback loops, and micro-interaction patterns every digital designer should master.",
    image: "/images/uploaded-projects/jci-microsoft.png",
    gradient: "linear-gradient(135deg, #181a1f 0%, #2c313b 55%, #121316 100%)",
    sections: [
      {
        heading: "01. REDUCE COGNITIVE FRICTION",
        paragraphs: [
          "Every step you remove from an onboarding or checkout flow directly improves user confidence and completion.",
        ],
      },
      {
        heading: "02. DESIGN CLEAR FEEDBACK STATES",
        paragraphs: [
          "Hover cues, active accordion highlights, and crisp confirmation messages assure users that every action registered.",
        ],
      },
      {
        heading: "03. PROGRESSIVE DISCLOSURE",
        paragraphs: [
          "Accordions and expandable drawers keep dense capability lists scannable while keeping detail one click away.",
        ],
      },
      {
        heading: "04. MOBILE IS NOT AN AFTERTHOUGHT",
        paragraphs: [
          "Design touch targets, compact floating navbars, and single-column stacks intentionally for small screens.",
        ],
      },
      {
        heading: "05. MEASURE REAL OUTCOMES",
        paragraphs: [
          "Pair qualitative user feedback with conversion, retention, and satisfaction metrics to guide every iteration.",
        ],
      },
    ],
  },
  {
    slug: "balancing-creativity-and-functionality-in-design",
    title: "BALANCING CREATIVITY AND FUNCTIONALITY IN DESIGN",
    category: "Insights",
    date: "Mar 24, 2025",
    excerpt:
      "Where expressive visual storytelling meets disciplined usability and measurable business impact.",
    image: "/images/portrait.jpg",
    gradient: "linear-gradient(135deg, #211f1b 0%, #443d32 55%, #161513 100%)",
    sections: [
      {
        heading: "01. ART SERVES CLARITY",
        paragraphs: [
          "Expressive 3D flips and bold typography should invite users deeper into your story, never obscure navigation.",
        ],
      },
      {
        heading: "02. CONSTRAINTS SPARK ORIGINALITY",
        paragraphs: [
          "Working within a strict 2-font system and tight color palette forces stronger layout and motion ideas.",
        ],
      },
      {
        heading: "03. SPEED IS A DESIGN FEATURE",
        paragraphs: [
          "Fluid 60fps animations and instant page transitions make creative sites feel truly premium.",
        ],
      },
      {
        heading: "04. BUILD TRUST THROUGH PROOF",
        paragraphs: [
          "Case studies that articulate real problems, solutions, and metrics win stronger client partnerships than visuals alone.",
        ],
      },
      {
        heading: "05. STAY CURIOUS",
        paragraphs: [
          "Experimenting with new tools, shaders, and interactive patterns keeps your client work feeling fresh and distinctive.",
        ],
      },
    ],
  },
];

export const journey: JourneyItem[] = [
  {
    role: "INFOGRAPHISTE (SAISONNIER)",
    company: "BM Print",
    period: "2023 - 2026",
  },
  {
    role: "INFOGRAPHISTE FREELANCE",
    company: "Clients locaux, clubs & associations (Tunisie)",
    period: "2019 - Aujourd'hui",
  },
  {
    role: "DESIGNER",
    company: "Microsoft Tech Club",
    period: "2023 - 2026",
  },
  {
    role: "DESIGNER",
    company: "JCI Kairouan & 30e Cérémonie ISET Sfax",
    period: "Événementiel & Administration",
  },
];

export const techStack: TechTool[] = [
  {
    name: "Adobe Photoshop",
    badge: "PS",
    description:
      "Retouche photo, photomontage, préparation colorimétrique et visuels événementiels.",
  },
  {
    name: "Adobe Illustrator",
    badge: "AI",
    description:
      "Création de logos, identités visuelles vectorielles, affiches et banderoles grand format.",
  },
  {
    name: "Adobe InDesign",
    badge: "ID",
    description:
      "Mise en page print, programmes officiels, brochures, CV et export prépresse.",
  },
  {
    name: "Suite Office",
    badge: "OF",
    description:
      "Word, Excel et PowerPoint pour la documentation, les devis et présentations clients.",
  },
  {
    name: "Master DevOps",
    badge: "DO",
    description:
      "Formation en cours à Horizon School Sousse après le diplôme IT à l'ISET Sfax (2026).",
  },
];

export const processBento = [
  {
    number: "01.",
    title: "RESEARCH & STRATEGY",
    description:
      "Deep-dive discovery into user behavior, market positioning, and clear business KPIs before touching pixels.",
    variant: "white" as const,
  },
  {
    number: "02.",
    title: "CONCEPT & IDEATION",
    description:
      "Rapid art direction, wireframing, and bold visual concepts to define an unmistakable aesthetic.",
    variant: "accent" as const,
  },
  {
    number: "03.",
    title: "FEEDBACK & REFINEMENT",
    description:
      "Collaborative critique loops sharpening typography, hierarchy, copy, and responsive breakpoints until every screen sings.",
    variant: "dark" as const,
  },
  {
    number: "04.",
    title: "TESTING & OPTIMIZATION",
    description:
      "Usability checks, cross-device motion tuning, and performance optimization for crisp 60fps interactions.",
    variant: "accent" as const,
  },
  {
    number: "05.",
    title: "LAUNCH & DELIVERY",
    description:
      "Smooth production deployment, clean design-system documentation, and post-launch support.",
    variant: "white" as const,
  },
];
