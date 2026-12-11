import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import defaultSiteContent from '../../../../public/data/site-content.json';
import { MangoVariety, SiteContent } from '../models/site-content.model';

@Injectable({ providedIn: 'root' })
export class SiteContentService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly document = inject(DOCUMENT);

  readonly content = signal<SiteContent>(defaultSiteContent as SiteContent);

  constructor() {
    this.syncRuntimeJson();
  }

  private syncRuntimeJson(): void {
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

    const dataUrl = new URL('data/site-content.json', this.document.baseURI).toString();
    fetch(dataUrl, { cache: 'no-cache' })
      .then((response) => (response.ok ? response.json() : null))
      .then((json: SiteContent | null) => {
        if (json?.brand?.name && Array.isArray(json.varieties)) {
          this.content.set(json);
        }
      })
      .catch(() => {
        // Keep bundled JSON snapshot when offline or during static verification
      });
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
