import { TestBed } from '@angular/core/testing';
import { SiteContentService, formatInNumber } from '@core';

describe('SiteContentService', () => {
  it('should assemble modular brand data, varieties, and stats cleanly', () => {
    const contentService = TestBed.inject(SiteContentService);
    const data = contentService.content();

    expect(data.brand.name).toBe('SRS Mango Business');
    expect(data.varieties.length).toBe(7);
    expect(data.varieties.map((v) => v.id)).toEqual([
      'banganapalli',
      'himayat',
      'alphonso',
      'neelam',
      'rasalu',
      'mallika',
      'chakkara-gutli',
    ]);
    expect(data.varieties.every((v) => v.boxWeightKg === 8)).toBe(true);
    expect(data.stats.map((s) => s.target)).toEqual([250, 50, 7, 8]);
    expect(data.about.farmProfile.length).toBe(10);
    expect(data.contactDetails.emailHref).toBe('mailto:shaikfareed65@gmail.com');
    expect(data.contactDetails.instagramUrl).toContain('instagram.com');
    expect(data.contactDetails.facebookUrl).toContain('facebook.com');
    expect(data.contactDetails.telegramUrl).toContain('t.me');
    expect(contentService.navLabel('/bulk-orders')).toBe('Bulk Orders');
    expect(contentService.navLabel('/unknown', 'Fallback')).toBe('Fallback');
    expect(contentService.buildWhatsappUrl('Test')).toContain(
      'https://wa.me/917386000050?text=Test',
    );
    expect(formatInNumber(12000)).toBe('12,000');
  });
});
