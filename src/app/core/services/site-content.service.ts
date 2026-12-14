import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import aboutJson from '@data/pages/about.json';
import bulkOrdersJson from '@data/pages/bulk-orders.json';
import communicationLinksJson from '@data/communication-links.json';
import contactJson from '@data/pages/contact.json';
import farmingPracticesJson from '@data/pages/farming-practices.json';
import homeJson from '@data/pages/home.json';
import mangoesJson from '@data/pages/mangoes.json';
import orchardsJson from '@data/pages/orchards.json';
import siteJson from '@data/site.json';
import varietiesJson from '@data/varieties.json';
import {
  AboutPageContent,
  BulkOrdersPageContent,
  ContactDetails,
  ContactPageContent,
  FarmingPracticesPageContent,
  HomePageContent,
  MangoVariety,
  MangoesPageContent,
  OrchardsPageContent,
  SiteContent,
  SiteSharedContent,
} from '../models';

const RUNTIME_DATA_FILES = [
  'data/site.json',
  'data/communication-links.json',
  'data/varieties.json',
  'data/pages/home.json',
  'data/pages/about.json',
  'data/pages/mangoes.json',
  'data/pages/orchards.json',
  'data/pages/farming-practices.json',
  'data/pages/bulk-orders.json',
  'data/pages/contact.json',
] as const;

function composeSiteContent(
  shared: SiteSharedContent,
  contactDetails: ContactDetails,
  varieties: MangoVariety[],
  home: HomePageContent,
  about: AboutPageContent,
  mangoes: MangoesPageContent,
  orchards: OrchardsPageContent,
  farmingPractices: FarmingPracticesPageContent,
  bulkOrders: BulkOrdersPageContent,
  contact: ContactPageContent,
): SiteContent {
  return {
    ...shared,
    contactDetails,
    varieties,
    home,
    about,
    mangoes,
    orchards,
    farmingPractices,
    bulkOrders,
    contact,
  };
}

const DEFAULT_SITE_CONTENT = composeSiteContent(
  siteJson as SiteSharedContent,
  communicationLinksJson as ContactDetails,
  varietiesJson as MangoVariety[],
  homeJson as HomePageContent,
  aboutJson as AboutPageContent,
  mangoesJson as MangoesPageContent,
  orchardsJson as OrchardsPageContent,
  farmingPracticesJson as FarmingPracticesPageContent,
  bulkOrdersJson as BulkOrdersPageContent,
  contactJson as ContactPageContent,
);

@Injectable({ providedIn: 'root' })
export class SiteContentService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly document = inject(DOCUMENT);

  readonly content = signal<SiteContent>(DEFAULT_SITE_CONTENT);

  readonly brand = computed(() => this.content().brand);
  readonly navigation = computed(() => this.content().navigation);
  readonly ui = computed(() => this.content().ui);
  readonly stats = computed(() => this.content().stats);
  readonly varieties = computed(() => this.content().varieties);
  readonly contactDetails = computed(() => this.content().contactDetails);
  readonly footer = computed(() => this.content().footer);

  constructor() {
    this.syncRuntimeJson();
  }

  private async syncRuntimeJson(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    if (userAgent.includes('jsdom') || typeof fetch !== 'function') {
      return;
    }

    const origin = this.document.location?.origin ?? '';
    if (!origin.startsWith('http')) {
      return;
    }

    try {
      const results = await Promise.all(
        RUNTIME_DATA_FILES.map(async (file) => {
          const url = new URL(file, this.document.baseURI).toString();
          const res = await fetch(url, { cache: 'no-cache' });
          return res.ok ? res.json() : null;
        }),
      );

      if (results.some((part) => part === null)) {
        return;
      }

      const [
        shared,
        contactDetails,
        varieties,
        home,
        about,
        mangoes,
        orchards,
        farmingPractices,
        bulkOrders,
        contact,
      ] = results;

      if (shared?.brand?.name && contactDetails?.phoneHref && Array.isArray(varieties)) {
        this.content.set(
          composeSiteContent(
            shared as SiteSharedContent,
            contactDetails as ContactDetails,
            varieties as MangoVariety[],
            home as HomePageContent,
            about as AboutPageContent,
            mangoes as MangoesPageContent,
            orchards as OrchardsPageContent,
            farmingPractices as FarmingPracticesPageContent,
            bulkOrders as BulkOrdersPageContent,
            contact as ContactPageContent,
          ),
        );
      }
    } catch {
      // Keep bundled JSON snapshot when offline or during static verification
    }
  }

  /** Looks up the navigation label for a route path instead of relying on array order. */
  navLabel(routePath: string, fallback = ''): string {
    return (
      this.navigation().items.find((item) => item.path === routePath)?.label ?? fallback
    );
  }

  buildWhatsappUrl(message?: string): string {
    const { contactDetails, home } = this.content();
    const text = message?.trim() || home.hero.whatsappGreeting;
    const encoded = encodeURIComponent(text);
    return `https://wa.me/${contactDetails.whatsappDigits}?text=${encoded}`;
  }

  findVarietyByOption(optionName: string): MangoVariety | undefined {
    const normalized = optionName.trim().toLowerCase();
    return this.content().varieties.find(
      (v) =>
        v.name.toLowerCase() === normalized ||
        v.name.toLowerCase().includes(normalized) ||
        v.id.toLowerCase() === normalized,
    );
  }

  estimateRatePerKg(optionName: string): number {
    const matched = this.findVarietyByOption(optionName);
    if (matched) {
      return matched.pricePerKg;
    }
    const varieties = this.content().varieties;
    if (!varieties.length) {
      return 0;
    }
    const avg = varieties.reduce((sum, item) => sum + item.pricePerKg, 0) / varieties.length;
    return Math.round(avg);
  }

  setPageMeta(title: string, description: string): void {
    this.titleService.setTitle(title);
    this.metaService.updateTag({ name: 'description', content: description });
  }
}
