export interface FarmingStep {
  stepNumber: string;
  season: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface HarvestCalendarEntry {
  variety: string;
  months: { month: string; status: 'early' | 'peak' | 'late' | 'off'; label: string }[];
  notes: string;
}

export interface FarmingStandard {
  title: string;
  description: string;
}

export interface FarmingPracticesPageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lead: string;
  stepsHeading: string;
  stepsSubheading: string;
  steps: FarmingStep[];
  calendarHeading: string;
  calendarSubheading: string;
  calendar: HarvestCalendarEntry[];
  standardsHeading: string;
  standards: FarmingStandard[];
}
