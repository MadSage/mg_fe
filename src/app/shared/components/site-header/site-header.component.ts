import { ChangeDetectionStrategy, Component, HostListener, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SiteContentService } from '../../../core/services/site-content.service';
import { BrandSealComponent } from '../brand-seal/brand-seal.component';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, BrandSealComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="announcement-bar">
      <div class="container announcement-inner">
        <span class="tagline-text">
          {{ brand().tagline }} · {{ brand().locationShort }}
        </span>
        <span class="hours-badge">
          {{ contact().workingHours }} · {{ ui().demoBrandBadge }}
        </span>
      </div>
    </div>

    <header class="site-header">
      <div class="container header-inner">
        <a routerLink="/" class="brand-link" (click)="closeMenu()">
          <app-brand-seal variant="lockup" [size]="44" />
        </a>

        <nav class="desktop-nav" aria-label="Primary navigation">
          @for (item of nav().items; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="is-active"
              [routerLinkActiveOptions]="{ exact: !!item.exact }"
              class="nav-link"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <div class="header-actions">
          <a
            [href]="whatsappUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-outline btn-sm desktop-only"
          >
            {{ nav().whatsappCtaLabel }}
          </a>
          <a [routerLink]="nav().primaryCtaPath" class="btn btn-gold btn-sm desktop-only">
            {{ nav().primaryCtaLabel }}
          </a>

          <button
            type="button"
            class="menu-toggle"
            [attr.aria-expanded]="menuOpen()"
            [attr.aria-label]="menuOpen() ? ui().closeMenuLabel : ui().openMenuLabel"
            (click)="toggleMenu()"
          >
            <span class="menu-bars" [class.open]="menuOpen()" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </div>

      @if (menuOpen()) {
        <div class="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <nav class="container mobile-nav">
            @for (item of nav().items; track item.path) {
              <a
                [routerLink]="item.path"
                routerLinkActive="is-active"
                [routerLinkActiveOptions]="{ exact: !!item.exact }"
                class="mobile-link"
                (click)="closeMenu()"
              >
                {{ item.label }}
              </a>
            }
            <div class="mobile-ctas">
              <a
                [href]="whatsappUrl()"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline"
                (click)="closeMenu()"
              >
                {{ ui().enquireOnWhatsapp }}
              </a>
              <a
                [routerLink]="nav().primaryCtaPath"
                class="btn btn-gold"
                (click)="closeMenu()"
              >
                {{ nav().primaryCtaLabel }}
              </a>
            </div>
          </nav>
        </div>
      }
    </header>
  `,
  styles: `
    .announcement-bar {
      background-color: var(--mango-gold-soft);
      color: var(--forest-green);
      font-size: 0.78rem;
      padding-block: 0.42rem;
      border-bottom: 1px solid rgba(23, 75, 43, 0.12);
    }

    .announcement-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .tagline-text {
      font-weight: 600;
      color: var(--forest-green);
    }

    .hours-badge {
      color: var(--leaf-green);
      font-weight: 700;
    }

    .site-header {
      position: sticky;
      top: 0;
      z-index: 900;
      background-color: rgba(255, 253, 247, 0.94);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border-warm);
    }

    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      min-height: 74px;
    }

    .brand-link {
      text-decoration: none;
      flex-shrink: 0;
    }

    .desktop-nav {
      display: flex;
      align-items: center;
      gap: 0.2rem;
    }

    .nav-link {
      padding: 0.45rem 0.72rem;
      border-radius: var(--radius-pill);
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--ink-primary);
      white-space: nowrap;
      transition: background-color var(--transition-base), color var(--transition-base);
    }

    .nav-link:hover {
      background-color: rgba(23, 75, 43, 0.07);
      color: var(--forest-green);
    }

    .nav-link.is-active {
      background-color: var(--mango-gold-soft);
      color: var(--forest-green);
      box-shadow: inset 0 0 0 1px rgba(244, 197, 66, 0.7);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 0.55rem;
      flex-shrink: 0;
    }

    .menu-toggle {
      display: none;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-warm);
      background-color: var(--surface-white);
      cursor: pointer;
    }

    .menu-bars {
      display: flex;
      flex-direction: column;
      gap: 5px;
      width: 20px;
    }

    .menu-bars span {
      display: block;
      height: 2px;
      width: 100%;
      background-color: var(--forest-green);
      border-radius: 2px;
      transition: transform 200ms ease, opacity 200ms ease;
    }

    .menu-bars.open span:nth-child(1) {
      transform: translateY(7px) rotate(45deg);
    }

    .menu-bars.open span:nth-child(2) {
      opacity: 0;
    }

    .menu-bars.open span:nth-child(3) {
      transform: translateY(-7px) rotate(-45deg);
    }

    .mobile-drawer {
      border-top: 1px solid var(--border-warm);
      background-color: var(--cream-light);
      padding-block: 1.15rem 1.5rem;
      box-shadow: var(--shadow-card);
    }

    .mobile-nav {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .mobile-link {
      padding: 0.72rem 1rem;
      border-radius: var(--radius-sm);
      text-decoration: none;
      font-weight: 600;
      color: var(--ink-primary);
    }

    .mobile-link.is-active {
      background-color: var(--mango-gold-soft);
      color: var(--forest-green);
      border: 1px solid rgba(244, 197, 66, 0.7);
    }

    .mobile-ctas {
      display: grid;
      grid-template-columns: 1fr;
      gap: 0.6rem;
      margin-top: 0.8rem;
      padding-top: 0.8rem;
      border-top: 1px solid var(--border-warm);
    }

    @media (max-width: 1080px) {
      .desktop-nav,
      .desktop-only {
        display: none;
      }

      .menu-toggle {
        display: inline-flex;
      }
    }

    @media (max-width: 640px) {
      .hours-badge {
        display: none;
      }
    }
  `,
})
export class SiteHeaderComponent {
  private readonly contentService = inject(SiteContentService);

  readonly brand = computed(() => this.contentService.content().brand);
  readonly nav = computed(() => this.contentService.content().navigation);
  readonly ui = computed(() => this.contentService.content().ui);
  readonly contact = computed(() => this.contentService.content().contactDetails);
  readonly whatsappUrl = computed(() => this.contentService.buildWhatsappUrl());

  readonly menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) {
      this.closeMenu();
    }
  }
}
