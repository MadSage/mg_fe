export interface ContactPageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lead: string;
  cardsHeading: string;
  cardLabels: {
    phone: string;
    whatsapp: string;
    email: string;
    proprietor?: string;
    deliveryCoverage?: string;
    instagram?: string;
    address: string;
    workingHours: string;
  };
  phoneCardCta?: string;
  whatsappCardCta: string;
  emailCardCta?: string;
  form: {
    heading: string;
    subheading: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    whatsappSubmitLabel: string;
    successTitle: string;
    successMessage: string;
  };
  location: {
    heading: string;
    subheading: string;
    regionBadge: string;
    corridors: { city: string; distance: string; driveTime: string }[];
    directionsNote: string;
  };
}
