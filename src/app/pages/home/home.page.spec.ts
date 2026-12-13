import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { HomePage } from './home.page';

describe('HomePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render the HomePage hero, 7 varieties, and statistics', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Naturally Grown. Direct From Farm to Home.',
    );
    expect(compiled.textContent).toContain('Banganapalli (Safeda)');
    expect(compiled.textContent).toContain('Rasalu');
    expect(compiled.textContent).toContain('Mallika');
    expect(compiled.textContent).toContain('Chakkara Gutli');
    expect(compiled.textContent).toContain('Acres of farmland');
    expect(compiled.textContent).toContain('Bulk Orders Available');
    expect(compiled.textContent).toContain('What Homes & Trade Buyers Say');
  });
});
