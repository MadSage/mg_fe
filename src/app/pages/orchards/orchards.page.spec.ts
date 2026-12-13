import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { OrchardsPage } from './orchards.page';

describe('OrchardsPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrchardsPage],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should filter orchard photos, open/close lightbox, and display videos on OrchardsPage', async () => {
    const fixture = TestBed.createComponent(OrchardsPage);
    await fixture.whenStable();
    const component = fixture.componentInstance;
    const compiled = fixture.nativeElement as HTMLElement;

    expect(component.filteredPhotos().length).toBe(11);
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
});
