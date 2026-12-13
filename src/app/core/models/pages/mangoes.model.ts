export interface MangoesPageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lead: string;
  filters: string[];
  calculator: {
    heading: string;
    subheading: string;
    varietyLabel: string;
    quantityLabel: string;
    presetBoxes: number[];
    estimatedTotalLabel: string;
    proceedToBulkLabel: string;
    whatsappOrderLabel: string;
  };
  varietyLabels: {
    harvestWindow: string;
    packOption: string;
    origin: string;
    enquireVariety: string;
    bulkOrderVariety: string;
  };
}
