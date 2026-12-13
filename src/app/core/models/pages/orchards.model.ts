export interface OrchardPhoto {
  id: string;
  title: string;
  category: string;
  caption: string;
  locationNote: string;
  image: string;
  imageAlt: string;
}

export interface OrchardVideo {
  id: string;
  title: string;
  duration: string;
  category: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  highlights: string[];
}

export interface OrchardsPageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lead: string;
  photosHeading: string;
  photosSubheading: string;
  categories: string[];
  photos: OrchardPhoto[];
  videosHeading: string;
  videosSubheading: string;
  videos: OrchardVideo[];
}
