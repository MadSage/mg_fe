export interface SpotlightCard {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  route: string;
  queryVariety?: string;
  image: string;
  imageAlt: string;
  tone: 'peach' | 'gold' | 'mint';
}

export interface BuyerTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export interface HomePageContent {
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
    floatingBadgeTitle: string;
    floatingBadgeSubtitle: string;
    whatsappGreeting: string;
  };
  statsHeading: string;
  statsSubheading: string;
  spotlights?: SpotlightCard[];
  aboutPreview: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaLabel: string;
    image: string;
    imageAlt: string;
    highlights: { title: string; description: string }[];
  };
  featuredMangoes: {
    eyebrow: string;
    heading: string;
    subheading: string;
    heirloomHeading?: string;
    viewAllLabel: string;
  };
  practicesTeaser: {
    eyebrow: string;
    heading: string;
    description: string;
    image: string;
    imageAlt: string;
    points: string[];
    ctaPrimary: string;
    ctaSecondary: string;
  };
  testimonials?: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: BuyerTestimonial[];
  };
  bulkBanner: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
}
