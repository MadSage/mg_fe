import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { AboutPage } from './about.page';

describe('AboutPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutPage],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render AboutPage farm profile and milestones', async () => {
    const fixture = TestBed.createComponent(AboutPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('S. Fareed Baba');
    expect(compiled.textContent).toContain('Narevaripalli, Gudur, Kothapeta, V Kota');
    expect(compiled.textContent).toContain('250 acres');
    expect(compiled.textContent).toContain('Naturally grown · Zero pesticides');
  });
});
