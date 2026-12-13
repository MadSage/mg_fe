import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('SRS');
    expect(compiled.textContent).toContain('MANGO BUSINESS');
    expect(compiled.textContent).toContain('Our Mangoes');
    expect(compiled.textContent).toContain('Bulk Orders');
    expect(compiled.textContent).toContain('shaikfareed65@gmail.com');
  });
});
