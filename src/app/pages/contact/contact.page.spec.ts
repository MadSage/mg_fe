import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { ContactPage } from './contact.page';

describe('ContactPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactPage],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render ContactPage business details and compose WhatsApp message', async () => {
    const fixture = TestBed.createComponent(ContactPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).not.toContain('73860');
    expect(compiled.textContent).not.toContain('shaikfareed65');
    expect(compiled.textContent).toContain('Call Orchard Desk');
    expect(compiled.textContent).toContain('Chat on WhatsApp');
    expect(compiled.textContent).toContain('Email Orchard Desk');
    expect(compiled.querySelector('a[href^="tel:"]')).toBeTruthy();
    expect(compiled.querySelector('a[href*="wa.me"]')).toBeTruthy();
    expect(compiled.querySelector('a[href^="mailto:"]')).toBeTruthy();
    expect(compiled.textContent).toContain('S. Fareed Baba');
    expect(compiled.textContent).toContain('Across India · Min. 8 kg');

    const formComp = fixture.debugElement.query(By.directive(ContactFormComponent))
      .componentInstance as ContactFormComponent;

    formComp.contactForm.patchValue({
      name: 'Meera',
      contact: 'meera@example.com',
      subject: 'Gift Boxes',
      message: 'Need two 8 kg Banganapalli boxes',
    });
    expect(formComp.composeWhatsappMessage()).toContain('Meera');
    formComp.sendMessage();
    expect(formComp.messageSent()).toBe(true);
  });
});
