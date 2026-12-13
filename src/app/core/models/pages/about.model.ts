export interface FarmProfileField {
  label: string;
  value: string;
}

export interface AboutMilestone {
  year: string;
  title: string;
  description: string;
}

export interface AboutPillar {
  title: string;
  description: string;
}

export interface AboutPageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lead: string;
  storyHeading: string;
  storyParagraphs: string[];
  storyImage: string;
  storyImageAlt: string;
  profileHeading: string;
  profileSubheading: string;
  profileDisclaimer: string;
  farmProfile: FarmProfileField[];
  milestonesHeading: string;
  milestones: AboutMilestone[];
  pillarsHeading: string;
  pillars: AboutPillar[];
}
