import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SiteContentService } from '@core';
import { App } from './app';
import { routes } from './app.routes';

describe('App Shell', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app shell with brand navigation and footer', async () => {
    const content = TestBed.inject(SiteContentService).content();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain(content.brand.shortTitle);
    expect(compiled.textContent).toContain(content.brand.shortSubtitle);
    expect(compiled.textContent).toContain('Our Mangoes');
    expect(compiled.textContent).toContain('Bulk Orders');
    expect(compiled.textContent).toContain(content.contactDetails.email);
  });
});
