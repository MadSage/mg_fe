import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { FarmingPracticesPage } from './farming-practices.page';

describe('FarmingPracticesPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FarmingPracticesPage],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render FarmingPracticesPage cultivation stages and November calendar', async () => {
    const fixture = TestBed.createComponent(FarmingPracticesPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Six Stages of Traditional Orchard Care');
    expect(compiled.textContent).toContain('100% Pesticide-Free Commitment');
    expect(compiled.textContent).toContain(
      'Seasonal Cultivation & Harvest Calendar (From November)',
    );
  });
});
