import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { PriceEstimatorComponent } from './components/price-estimator/price-estimator.component';
import { MangoesPage } from './mangoes.page';

describe('MangoesPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MangoesPage],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should filter varieties and calculate box estimate on MangoesPage', async () => {
    const fixture = TestBed.createComponent(MangoesPage);
    await fixture.whenStable();
    const component = fixture.componentInstance;

    expect(component.filteredVarieties().length).toBe(7);
    component.setFilter('Late Season');
    expect(component.filteredVarieties().map((v) => v.id)).toEqual(['neelam']);

    component.setFilter('Heirloom');
    expect(component.filteredVarieties().map((v) => v.id)).toContain('rasalu');
    expect(component.filteredVarieties().map((v) => v.id)).toContain('chakkara-gutli');

    const estimator = fixture.debugElement.query(By.directive(PriceEstimatorComponent))
      .componentInstance as PriceEstimatorComponent;
    estimator.setQuantity(10);
    expect(estimator.estimatedTotal()).toBe(1200);
  });
});
