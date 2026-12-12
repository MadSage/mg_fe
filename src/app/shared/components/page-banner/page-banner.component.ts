import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '../../../core/services/site-content.service';

@Component({
  selector: 'app-page-banner',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-banner">
      <div class="banner-glow" aria-hidden="true"></div>
      <div class="container banner-inner">
        <div class="banner-top-row">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a routerLink="/">{{ ui().backToHome }}</a>
            <span aria-hidden="true">/</span>
            <span>{{ currentLabel() }}</span>
          </nav>
          <span class="demo-pill">{{ ui().demoBrandBadge }}</span>
        </div>

        <span class="eyebrow">{{ eyebrow() }}</span>
        <h1>{{ heading() }}</h1>
        <p class="banner-lead">{{ lead() }}</p>
      </div>
    </section>
  `,
  styles: `
    .page-banner {
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, var(--surface-white) 0%, var(--cream) 55%, var(--leaf-green-soft) 100%);
      color: var(--ink-primary);
      padding-block: clamp(2.8rem, 5vw, 4.2rem);
      border-bottom: 3px solid var(--mango-gold);
    }

    .banner-glow {
      position: absolute;
      inset: -40% -15% auto auto;
      width: 480px;
      height: 480px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(244, 197, 66, 0.34) 0%, rgba(244, 197, 66, 0) 70%);
      pointer-events: none;
    }

    .banner-inner {
      position: relative;
      z-index: 1;
    }

    .banner-top-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      margin-bottom: 1.4rem;
    }

    .breadcrumb {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.85rem;
      color: var(--ink-secondary);
    }

    .breadcrumb a {
      text-decoration: none;
      color: var(--forest-green);
      font-weight: 600;
    }

    .breadcrumb a:hover {
      text-decoration: underline;
    }

    .demo-pill {
      font-size: 0.76rem;
      font-weight: 600;
      padding: 0.3rem 0.75rem;
      border-radius: var(--radius-pill);
      background: rgba(255, 255, 255, 0.85);
      border: 1px solid var(--border-gold);
      color: var(--forest-green);
    }

    .eyebrow {
      color: var(--leaf-green);
    }

    h1 {
      color: var(--forest-green);
      font-size: clamp(2.1rem, 4.5vw, 3.25rem);
      margin-top: 0.65rem;
      max-width: 780px;
    }

    .banner-lead {
      margin-top: 1rem;
      max-width: 680px;
      font-size: 1.08rem;
      color: var(--ink-secondary);
    }
  `,
})
export class PageBannerComponent {
  private readonly contentService = inject(SiteContentService);
  readonly ui = computed(() => this.contentService.content().ui);

  readonly eyebrow = input.required<string>();
  readonly heading = input.required<string>();
  readonly lead = input.required<string>();
  readonly currentLabel = input.required<string>();
}
