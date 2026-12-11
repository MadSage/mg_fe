import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { EnquiryService } from './core/services/enquiry.service';
import { SiteContentService } from './core/services/site-content.service';
import { AboutPage } from './pages/about/about.page';
import { BulkOrdersPage } from './pages/bulk-orders/bulk-orders.page';
import { ContactPage } from './pages/contact/contact.page';
import { FarmingPracticesPage } from './pages/farming-practices/farming-practices.page';
import { HomePage } from './pages/home/home.page';
import { MangoesPage } from './pages/mangoes/mangoes.page';
import { OrchardsPage } from './pages/orchards/orchards.page';

describe('Sunrise Mango Estates App', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app shell with brand navigation and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('SUNRISE');
    expect(compiled.textContent).toContain('MANGO ESTATES');
    expect(compiled.textContent).toContain('Our Mangoes');
    expect(compiled.textContent).toContain('Bulk Orders');
    expect(compiled.textContent).toContain('hello@sunrisemango.example');
  });

  it('should load all brand data, varieties, and stats from site-content.json', () => {
    const contentService = TestBed.inject(SiteContentService);
    const data = contentService.content();

    expect(data.brand.name).toBe('Sunrise Mango Estates');
    expect(data.varieties.length).toBe(4);
    expect(data.varieties.map((v) => v.pricePerKg)).toEqual([120, 220, 250, 100]);
    expect(data.stats.map((s) => s.target)).toEqual([45, 3200, 4, 18]);
    expect(data.about.farmProfile.length).toBe(10);
    expect(contentService.buildWhatsappUrl('Test')).toContain('https://wa.me/919000000000?text=Test');
  });

  it('should render the HomePage hero and statistics', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('Experience the Taste of Nature.');
    expect(compiled.textContent).toContain('Banganapalli (Safeda)');
    expect(compiled.textContent).toContain('Acres of farmland');
  });

  it('should render AboutPage farm profile and milestones', async () => {
    const fixture = TestBed.createComponent(AboutPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Lakshmipuram, Chittoor, Andhra Pradesh');
    expect(compiled.textContent).toContain('3,200 mango trees');
    expect(compiled.textContent).toContain('Traditional orchard management');
  });

  it('should filter varieties and calculate box estimate on MangoesPage', async () => {
    const fixture = TestBed.createComponent(MangoesPage);
    await fixture.whenStable();
    const component = fixture.componentInstance;

    expect(component.filteredVarieties().length).toBe(4);
    component.setFilter('Late Season');
    expect(component.filteredVarieties().map((v) => v.id)).toEqual(['neelam']);

    component.setQuantity(10);
    expect(component.estimatedTotal()).toBe(1200);
  });

  it('should filter orchard photos, open/close lightbox, and display videos on OrchardsPage', async () => {
    const fixture = TestBed.createComponent(OrchardsPage);
    await fixture.whenStable();
    const component = fixture.componentInstance;
    const compiled = fixture.nativeElement as HTMLElement;

    expect(component.filteredPhotos().length).toBe(8);
    component.setCategory('Packing');
    expect(component.filteredPhotos().length).toBe(2);

    const firstPhoto = component.filteredPhotos()[0];
    component.openLightbox(firstPhoto);
    fixture.detectChanges();
    expect(compiled.querySelector('.lightbox-dialog')).toBeTruthy();

    component.closeLightbox();
    fixture.detectChanges();
    expect(compiled.querySelector('.lightbox-dialog')).toBeFalsy();
    expect(compiled.querySelectorAll('video').length).toBe(3);
  });

  it('should render FarmingPracticesPage harvest stages and seasonal calendar', async () => {
    const fixture = TestBed.createComponent(FarmingPracticesPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Six Stages of Orchard Stewardship');
    expect(compiled.textContent).toContain('100% Carbide-Free Promise');
    expect(compiled.textContent).toContain('Seasonal Harvest Calendar (April – June)');
  });

  it('should manage sample enquiries and add new submissions in BulkOrdersPage', async () => {
    const enquiryService = TestBed.inject(EnquiryService);
    expect(enquiryService.enquiries().length).toBe(4);
    expect(enquiryService.enquiries()[0].customer).toBe('Ravi Kumar');
    expect(enquiryService.enquiries()[3].customer).toBe('FreshMart Supermarket');

    const fixture = TestBed.createComponent(BulkOrdersPage);
    await fixture.whenStable();
    const component = fixture.componentInstance;

    component.enquiryForm.patchValue({
      customer: 'Kaveri Fruit House',
      requirement: 'Alphonso',
      quantityKg: 150,
      buyerType: 'Wholesale',
      city: 'Bengaluru',
    });
    component.submitEnquiry();

    expect(enquiryService.enquiries().length).toBe(5);
    expect(enquiryService.enquiries()[0].customer).toBe('Kaveri Fruit House');
    expect(enquiryService.enquiries()[0].quantityDisplay).toBe('150 kg');

    enquiryService.resetSampleData();
    expect(enquiryService.enquiries().length).toBe(4);
  });

  it('should render ContactPage business details and compose WhatsApp message', async () => {
    const fixture = TestBed.createComponent(ContactPage);
    await fixture.whenStable();
    const component = fixture.componentInstance;
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('+91 90000 00000');
    expect(compiled.textContent).toContain('@sunrisemangoestates');
    expect(compiled.textContent).toContain('8 AM – 6 PM');

    component.contactForm.patchValue({
      name: 'Meera',
      contact: '+91 90000 12345',
      subject: 'Gift Boxes',
      message: 'Need two 5 kg Banganapalli boxes',
    });
    expect(component.composeWhatsappMessage()).toContain('Meera');
    component.sendMessage();
    expect(component.messageSent()).toBe(true);
  });
});
