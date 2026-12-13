import { BuyerType, EnquiryItem, EnquiryStatus } from '../enquiry.model';

export interface BulkOrdersPageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lead: string;
  form: {
    heading: string;
    subheading: string;
    customerLabel: string;
    customerPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    buyerTypeLabel: string;
    buyerTypes: { value: BuyerType; label: string }[];
    varietyLabel: string;
    varietyOptions: string[];
    quantityLabel: string;
    quantityPresetsKg: number[];
    notesLabel: string;
    notesPlaceholder: string;
    estimatedNote: string;
    submitLabel: string;
    whatsappSendLabel: string;
    successTitle: string;
    successMessage: string;
    validationError: string;
  };
  management: {
    heading: string;
    subheading: string;
    demoNote: string;
    filterOptions: ('All' | BuyerType)[];
    statusOptions: EnquiryStatus[];
    resetDemoLabel: string;
    whatsappReplyLabel: string;
    emptyState: string;
    columns: {
      customer: string;
      requirement: string;
      quantity: string;
      type: string;
      status: string;
      actions: string;
    };
  };
  sampleEnquiries: EnquiryItem[];
}
