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
  bulkBanner: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
}
