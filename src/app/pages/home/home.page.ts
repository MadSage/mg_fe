import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '../../core/services/site-content.service';
import { AnimatedCounterComponent } from '../../shared/components/animated-counter/animated-counter.component';
import { BrandSealComponent } from '../../shared/components/brand-seal/brand-seal.component';
import { VarietyCardComponent } from '../../shared/components/variety-card/variety-card.component';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, AnimatedCounterComponent, BrandSealComponent, VarietyCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Hero Section -->
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <span class="eyebrow">{{ hero().eyebrow }}</span>
          <h1>{{ hero().heading }}</h1>
          <p class="hero-sub">{{ hero().subheading }}</p>

          <p class="hero-tagline">
            <strong>{{ brand().tagline }}</strong>
            <span>{{ brand().subTagline }}</span>
          </p>

          <div class="hero-actions">
            <a routerLink="/mangoes" class="btn btn-gold">
              {{ hero().primaryCta }}
            </a>
            <a
              [href]="heroWhatsappUrl()"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline-light"
            >
              {{ hero().secondaryCta }}
            </a>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-frame">
            <img
              [src]="hero().image"
              [alt]="hero().imageAlt"
              width="1344"
              height="756"
              fetchpriority="high"
            />
            <div class="floating-badge">
              <app-brand-seal variant="crest" [size]="68" />
              <div>
                <p class="badge-title">{{ hero().floatingBadgeTitle }}</p>
                <p class="badge-sub">{{ hero().floatingBadgeSubtitle }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Animated Statistics Band -->
    <section class="section stats-section">
      <div class="container">
        <div class="section-header centered">
          <span class="eyebrow">{{ brand().locationShort }}</span>
          <h2>{{ home().statsHeading }}</h2>
          <p>{{ home().statsSubheading }}</p>
        </div>

        <div class="stats-grid">
          @for (stat of stats(); track stat.id) {
            <div class="stat-card card-surface">
              <div class="stat-value">
                <app-animated-counter [target]="stat.target" [suffix]="stat.suffix" />
              </div>
              <div class="stat-label">{{ stat.label }}</div>
              <p class="stat-detail">{{ stat.detail }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- About Preview -->
    <section class="section section-alt">
      <div class="container split-grid">
        <div class="split-media">
          <img
            [src]="aboutPreview().image"
            [alt]="aboutPreview().imageAlt"
            loading="lazy"
            width="1152"
            height="864"
          />
        </div>

        <div class="split-content">
          <span class="eyebrow">{{ aboutPreview().eyebrow }}</span>
          <h2>{{ aboutPreview().heading }}</h2>
          <p class="split-desc">{{ aboutPreview().description }}</p>

          <div class="highlights-list">
            @for (item of aboutPreview().highlights; track item.title) {
              <div class="highlight-item">
                <span class="highlight-dot" aria-hidden="true"></span>
                <div>
                  <h3>{{ item.title }}</h3>
                  <p>{{ item.description }}</p>
                </div>
              </div>
            }
          </div>

          <div class="split-cta">
            <a routerLink="/about" class="btn btn-primary">
              {{ aboutPreview().ctaLabel }}
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Mangoes -->
    <section class="section">
      <div class="container">
        <div class="catalog-head">
          <div class="section-header">
            <span class="eyebrow">{{ featured().eyebrow }}</span>
            <h2>{{ featured().heading }}</h2>
            <p>{{ featured().subheading }}</p>
          </div>
          <a routerLink="/mangoes" class="btn btn-outline">
            {{ featured().viewAllLabel }}
          </a>
        </div>

        <div class="varieties-grid">
          @for (variety of varieties(); track variety.id) {
            <app-variety-card [variety]="variety" />
          }
        </div>

        <div class="note-row">
          <span class="demo-note">{{ ui().demoPricesNote }}</span>
        </div>
      </div>
    </section>

    <!-- Farming Practices & Orchard Teaser -->
    <section class="section section-alt">
      <div class="container split-grid reverse-desktop">
        <div class="split-content">
          <span class="eyebrow">{{ practices().eyebrow }}</span>
          <h2>{{ practices().heading }}</h2>
          <p class="split-desc">{{ practices().description }}</p>

          <ul class="check-list">
            @for (point of practices().points; track point) {
              <li>{{ point }}</li>
            }
          </ul>

          <div class="teaser-actions">
            <a routerLink="/farming-practices" class="btn btn-primary">
              {{ practices().ctaPrimary }}
            </a>
            <a routerLink="/orchards" class="btn btn-outline">
              {{ practices().ctaSecondary }}
            </a>
          </div>
        </div>

        <div class="split-media">
          <img
            [src]="practices().image"
            [alt]="practices().imageAlt"
            loading="lazy"
            width="1152"
            height="864"
          />
        </div>
      </div>
    </section>

    <!-- Bulk & Wholesale CTA -->
    <section class="section section-forest">
      <div class="container bulk-banner">
        <div class="bulk-copy">
          <span class="eyebrow">{{ bulkBanner().eyebrow }}</span>
          <h2>{{ bulkBanner().heading }}</h2>
          <p>{{ bulkBanner().description }}</p>
        </div>
        <div class="bulk-actions">
          <a routerLink="/bulk-orders" class="btn btn-gold">
            {{ bulkBanner().ctaPrimary }}
          </a>
          <a routerLink="/contact" class="btn btn-outline-light">
            {{ bulkBanner().ctaSecondary }}
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero {
      background: linear-gradient(135deg, var(--surface-white) 0%, var(--cream) 58%, var(--leaf-green-soft) 100%);
      color: var(--ink-primary);
      padding-block: clamp(2.8rem, 5vw, 4.5rem);
      border-bottom: 4px solid var(--mango-gold);
    }

    .hero-grid {
      display: grid;
      grid-template-columns: 1.05fr 1.15fr;
      align-items: center;
      gap: clamp(2rem, 4vw, 3.5rem);
    }

    .hero-copy .eyebrow {
      color: var(--leaf-green);
    }

    .hero-copy h1 {
      color: var(--forest-green);
      font-size: clamp(2.4rem, 4.8vw, 3.85rem);
      margin-top: 0.75rem;
    }

    .hero-sub {
      margin-top: 1.1rem;
      font-size: 1.08rem;
      color: var(--ink-secondary);
      max-width: 56ch;
    }

    .hero-tagline {
      margin-top: 1.2rem;
      padding-left: 0.95rem;
      border-left: 3px solid var(--mango-gold);
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
      font-size: 0.94rem;
      color: var(--ink-secondary);
    }

    .hero-tagline strong {
      color: var(--forest-green);
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.85rem;
      margin-top: 1.75rem;
    }

    .hero-frame {
      position: relative;
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 2px solid var(--border-gold);
      box-shadow: var(--shadow-elevated);
      aspect-ratio: 16 / 10;
    }

    .floating-badge {
      position: absolute;
      left: 1rem;
      bottom: 1rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.55rem 1rem 0.55rem 0.6rem;
      border-radius: var(--radius-md);
      background: rgba(255, 253, 247, 0.94);
      border: 1px solid var(--border-gold);
      backdrop-filter: blur(8px);
      box-shadow: var(--shadow-soft);
    }

    .badge-title {
      font-family: var(--font-display);
      color: var(--forest-green);
      font-weight: 700;
      font-size: 0.96rem;
    }

    .badge-sub {
      font-size: 0.78rem;
      color: var(--ink-secondary);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1.25rem;
    }

    .stat-card {
      padding: 1.65rem 1.4rem;
      text-align: center;
    }

    .stat-value {
      font-family: var(--font-display);
      font-size: clamp(2.1rem, 3.8vw, 2.9rem);
      font-weight: 700;
      color: var(--forest-green);
      line-height: 1.1;
    }

    .stat-label {
      margin-top: 0.45rem;
      font-weight: 700;
      color: var(--leaf-green);
      font-size: 1rem;
    }

    .stat-detail {
      margin-top: 0.35rem;
      font-size: 0.85rem;
      color: var(--ink-muted);
    }

    .hero-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .highlights-list {
      margin-top: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .highlight-item {
      display: flex;
      align-items: flex-start;
      gap: 0.85rem;
    }

    .highlight-dot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background-color: var(--mango-gold);
      border: 2px solid var(--forest-green);
      margin-top: 0.4rem;
      flex-shrink: 0;
    }

    .highlight-item h3 {
      font-size: 1.05rem;
      font-family: var(--font-sans);
      font-weight: 700;
    }

    .highlight-item p {
      font-size: 0.9rem;
      color: var(--ink-secondary);
      margin-top: 0.15rem;
    }

    .split-cta,
    .teaser-actions {
      margin-top: 1.6rem;
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .catalog-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 2.2rem;
    }

    .catalog-head .section-header {
      margin-bottom: 0;
    }

    .varieties-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1.35rem;
    }

    .note-row {
      margin-top: 1.5rem;
      display: flex;
      justify-content: center;
    }

    .check-list {
      margin: 1.35rem 0 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
    }

    .check-list li {
      position: relative;
      padding-left: 1.65rem;
      font-weight: 500;
      color: var(--ink-primary);
    }

    .check-list li::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: var(--leaf-green);
      font-weight: 800;
    }

    .bulk-banner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
    }

    .bulk-copy {
      max-width: 650px;
    }

    .bulk-copy h2 {
      font-size: clamp(1.75rem, 3vw, 2.45rem);
      margin-top: 0.55rem;
    }

    .bulk-copy p {
      margin-top: 0.85rem;
      color: var(--ink-secondary);
    }

    .bulk-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.8rem;
    }

    @media (max-width: 1120px) {
      .varieties-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 920px) {
      .hero-grid {
        grid-template-columns: 1fr;
      }

      .stats-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 600px) {
      .stats-grid,
      .varieties-grid {
        grid-template-columns: 1fr;
      }

      .floating-badge {
        position: static;
        border-radius: 0;
        border: 0;
        border-top: 1px solid rgba(244, 197, 66, 0.35);
      }

      .hero-frame {
        aspect-ratio: auto;
      }
    }
  `,
})
export class HomePage implements OnInit {
  private readonly contentService = inject(SiteContentService);

  readonly brand = computed(() => this.contentService.content().brand);
  readonly ui = computed(() => this.contentService.content().ui);
  readonly home = computed(() => this.contentService.content().home);
  readonly hero = computed(() => this.home().hero);
  readonly stats = computed(() => this.contentService.content().stats);
  readonly aboutPreview = computed(() => this.home().aboutPreview);
  readonly featured = computed(() => this.home().featuredMangoes);
  readonly practices = computed(() => this.home().practicesTeaser);
  readonly bulkBanner = computed(() => this.home().bulkBanner);
  readonly varieties = computed(() => this.contentService.content().varieties);
  readonly heroWhatsappUrl = computed(() =>
    this.contentService.buildWhatsappUrl(this.hero().whatsappGreeting),
  );

  ngOnInit(): void {
    this.contentService.setPageMeta(this.home().metaTitle, this.home().metaDescription);
  }
}
