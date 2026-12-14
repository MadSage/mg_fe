import { AboutPageContent } from './pages/about.model';
import { BulkOrdersPageContent } from './pages/bulk-orders.model';
import { ContactPageContent } from './pages/contact.model';
import { FarmingPracticesPageContent } from './pages/farming-practices.model';
import { HomePageContent } from './pages/home.model';
import { MangoesPageContent } from './pages/mangoes.model';
import { OrchardsPageContent } from './pages/orchards.model';
import { ContactDetails, SiteSharedContent } from './site.model';
import { MangoVariety } from './variety.model';

export * from './enquiry.model';
export * from './pages/about.model';
export * from './pages/bulk-orders.model';
export * from './pages/contact.model';
export * from './pages/farming-practices.model';
export * from './pages/home.model';
export * from './pages/mangoes.model';
export * from './pages/orchards.model';
export * from './site.model';
export * from './variety.model';

export interface SiteContent extends SiteSharedContent {
  contactDetails: ContactDetails;
  varieties: MangoVariety[];
  home: HomePageContent;
  about: AboutPageContent;
  mangoes: MangoesPageContent;
  orchards: OrchardsPageContent;
  farmingPractices: FarmingPracticesPageContent;
  bulkOrders: BulkOrdersPageContent;
  contact: ContactPageContent;
}
