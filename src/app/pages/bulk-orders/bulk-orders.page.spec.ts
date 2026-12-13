import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { EnquiryService } from '@core';
import { routes } from '../../app.routes';
import { BulkOrdersPage } from './bulk-orders.page';
import { BulkEnquiryFormComponent } from './components/bulk-enquiry-form/bulk-enquiry-form.component';

describe('BulkOrdersPage', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [BulkOrdersPage],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should enforce 8 kg minimum and manage enquiries in BulkOrdersPage', async () => {
    const enquiryService = TestBed.inject(EnquiryService);
    expect(enquiryService.enquiries().length).toBe(4);
    expect(enquiryService.enquiries()[0].customer).toBe('Ravi Kumar (Individual Consumer)');
    expect(enquiryService.enquiries()[3].customer).toBe('Deccan Export Traders');

    const fixture = TestBed.createComponent(BulkOrdersPage);
    await fixture.whenStable();

    const formComp = fixture.debugElement.query(By.directive(BulkEnquiryFormComponent))
      .componentInstance as BulkEnquiryFormComponent;

    formComp.enquiryForm.patchValue({
      customer: 'Small Order Test',
      requirement: 'Rasalu',
      quantityKg: 5,
      buyerType: 'Retail',
      city: 'Gudur',
    });
    formComp.submitEnquiry();
    expect(formComp.validationFailed()).toBe(true);
    expect(enquiryService.enquiries().length).toBe(4);

    formComp.enquiryForm.patchValue({
      customer: 'Kaveri Fruit House',
      requirement: 'Alphonso',
      quantityKg: 150,
      buyerType: 'Wholesale',
      city: 'Bengaluru',
    });
    formComp.submitEnquiry();

    expect(formComp.validationFailed()).toBe(false);
    expect(enquiryService.enquiries().length).toBe(5);
    expect(enquiryService.enquiries()[0].customer).toBe('Kaveri Fruit House');
    expect(enquiryService.enquiries()[0].quantityDisplay).toBe('150 kg');

    enquiryService.resetSampleData();
    expect(enquiryService.enquiries().length).toBe(4);
  });
});
