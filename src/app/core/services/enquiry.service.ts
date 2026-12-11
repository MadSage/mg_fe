import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { BuyerType, EnquiryItem, EnquiryStatus } from '../models/site-content.model';
import { SiteContentService } from './site-content.service';

const STORAGE_KEY = 'sunrise_mango_demo_enquiries_v1';

export interface NewEnquiryInput {
  customer: string;
  requirement: string;
  quantityKg: number;
  buyerType: BuyerType;
  phone: string;
  city: string;
  notes: string;
}

@Injectable({ providedIn: 'root' })
export class EnquiryService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly contentService = inject(SiteContentService);

  private readonly enquiriesState = signal<EnquiryItem[]>(this.loadInitialEnquiries());

  readonly enquiries = this.enquiriesState.asReadonly();
  readonly totalCount = computed(() => this.enquiriesState().length);
  readonly totalKg = computed(() =>
    this.enquiriesState().reduce((sum, item) => sum + item.quantityKg, 0),
  );

  private loadInitialEnquiries(): EnquiryItem[] {
    const defaults = this.cloneSamples();
    if (!isPlatformBrowser(this.platformId)) {
      return defaults;
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        return defaults;
      }
      const parsed = JSON.parse(saved) as EnquiryItem[];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaults;
    } catch {
      return defaults;
    }
  }

  private cloneSamples(): EnquiryItem[] {
    return this.contentService.content().bulkOrders.sampleEnquiries.map((item) => ({ ...item }));
  }

  private persist(items: EnquiryItem[]): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  addEnquiry(input: NewEnquiryInput): EnquiryItem {
    const quantityKg = Math.max(1, Math.round(input.quantityKg));
    const entry: EnquiryItem = {
      id: `enq-${Date.now()}`,
      customer: input.customer.trim(),
      requirement: input.requirement.trim(),
      quantityKg,
      quantityDisplay: `${quantityKg.toLocaleString('en-IN')} kg`,
      buyerType: input.buyerType,
      phone: input.phone.trim() || this.contentService.content().contactDetails.phone,
      city: input.city.trim() || 'Andhra Pradesh',
      notes: input.notes.trim(),
      status: 'New',
      createdAt: 'Just now (Demo)',
    };

    const next = [entry, ...this.enquiriesState()];
    this.enquiriesState.set(next);
    this.persist(next);
    return entry;
  }

  updateStatus(id: string, status: EnquiryStatus): void {
    const next = this.enquiriesState().map((item) =>
      item.id === id ? { ...item, status } : item,
    );
    this.enquiriesState.set(next);
    this.persist(next);
  }

  resetSampleData(): void {
    const defaults = this.cloneSamples();
    this.enquiriesState.set(defaults);
    if (isPlatformBrowser(this.platformId)) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage error
      }
    }
  }
}
