import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SiteContentService } from '@core';
import { FilterPillsComponent, NavBarComponent, SiteHeaderComponent } from '@shared';
import { routes } from '../../../app.routes';

describe('Shared Navigation Components', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavBarComponent, SiteHeaderComponent, FilterPillsComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render NavBarComponent independently and close SiteHeader mobile menu on navigation', async () => {
    const navFixture = TestBed.createComponent(NavBarComponent);
    navFixture.componentRef.setInput('orientation', 'vertical');
    await navFixture.whenStable();

    let emitted = false;
    navFixture.componentInstance.navigate.subscribe(() => {
      emitted = true;
    });

    const expectedCount = TestBed.inject(SiteContentService).navigation().items.length;
    const links = navFixture.nativeElement.querySelectorAll('a.nav-item');
    expect(links.length).toBe(expectedCount);
    (links[0] as HTMLAnchorElement).click();
    expect(emitted).toBe(true);

    const headerFixture = TestBed.createComponent(SiteHeaderComponent);
    await headerFixture.whenStable();
    headerFixture.componentInstance.toggleMenu();
    headerFixture.detectChanges();
    expect(headerFixture.nativeElement.querySelector('.mobile-drawer')).toBeTruthy();

    const drawerNavLinks = headerFixture.nativeElement.querySelectorAll('.mobile-drawer a.nav-item');
    (drawerNavLinks[1] as HTMLAnchorElement).click();
    headerFixture.detectChanges();
    expect(headerFixture.componentInstance.menuOpen()).toBe(false);
    expect(headerFixture.nativeElement.querySelector('.mobile-drawer')).toBeFalsy();

    expect(headerFixture.componentInstance.scrolled()).toBe(false);
    Object.defineProperty(window, 'scrollY', { value: 120, configurable: true });
    window.dispatchEvent(new Event('scroll'));
    headerFixture.detectChanges();
    expect(headerFixture.componentInstance.scrolled()).toBe(true);
    expect(headerFixture.nativeElement.querySelector('.site-header.scrolled')).toBeTruthy();
  });

  it('should emit selected option from FilterPillsComponent', async () => {
    const fixture = TestBed.createComponent(FilterPillsComponent);
    fixture.componentRef.setInput('options', ['All', 'Retail', 'Wholesale']);
    fixture.componentRef.setInput('active', 'All');
    await fixture.whenStable();

    let picked = '';
    fixture.componentInstance.select.subscribe((val) => {
      picked = val;
    });

    const buttons = fixture.nativeElement.querySelectorAll('button.filter-btn');
    expect(buttons.length).toBe(3);
    expect(buttons[0].classList).toContain('active');
    (buttons[2] as HTMLButtonElement).click();
    expect(picked).toBe('Wholesale');
  });
});
