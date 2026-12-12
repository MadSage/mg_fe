import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '../../core/services/site-content.service';
import { PageBannerComponent } from '../../shared/components/page-banner/page-banner.component';

@Component({
  selector: 'app-farming-practices-page',
  imports: [RouterLink, PageBannerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-banner
      [eyebrow]="practices().eyebrow"
      [heading]="practices().heading"
      [lead]="practices().lead"
      [currentLabel]="navLabel()"
    />

    <!-- Cultivation & Harvest Steps -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">{{ brand().sealMotto }}</span>
          <h2>{{ practices().stepsHeading }}</h2>
          <p>{{ practices().stepsSubheading }}</p>
        </div>

        <div class="steps-grid">
          @for (step of practices().steps; track step.stepNumber) {
            <article class="step-card card-surface">
              <div class="step-media">
                <img
                  [src]="step.image"
                  [alt]="step.imageAlt"
                  loading="lazy"
                  width="1152"
                  height="864"
                />
                <span class="step-num">{{ step.stepNumber }}</span>
              </div>
              <div class="step-body">
                <span class="step-season">{{ step.season }}</span>
                <h3>{{ step.title }}</h3>
                <p class="step-desc">{{ step.description }}</p>
                <p class="step-detail">{{ step.detail }}</p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Seasonal Harvest Calendar -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">{{ brand().locationShort }}</span>
          <h2>{{ practices().calendarHeading }}</h2>
          <p>{{ practices().calendarSubheading }}</p>
        </div>

        <div class="calendar-table card-surface">
          @for (entry of practices().calendar; track entry.variety) {
            <div class="calendar-row">
              <div class="cal-variety">
                <h3>{{ entry.variety }}</h3>
                <p>{{ entry.notes }}</p>
              </div>
              <div class="cal-months">
                @for (m of entry.months; track m.month) {
                  <div class="month-cell" [attr.data-status]="m.status">
                    <span class="month-name">{{ m.month }}</span>
                    <span class="month-badge">{{ m.label }}</span>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Orchard Guarantees -->
    <section class="section section-forest">
      <div class="container">
        <div class="section-header centered">
          <span class="eyebrow">{{ brand().name }}</span>
          <h2>{{ practices().standardsHeading }}</h2>
        </div>

        <div class="standards-grid">
          @for (std of practices().standards; track std.title) {
            <article class="standard-card">
              <h3>{{ std.title }}</h3>
              <p>{{ std.description }}</p>
            </article>
          }
        </div>

        <div class="cta-row">
          <a routerLink="/mangoes" class="btn btn-gold">{{ ui().exploreMangoes }}</a>
          <a routerLink="/bulk-orders" class="btn btn-outline-light">{{ ui().requestBulkQuote }}</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .steps-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.35rem;
    }

    .step-card {
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .step-media {
      position: relative;
      aspect-ratio: 4 / 3;
    }

    .step-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .step-num {
      position: absolute;
      top: 0.85rem;
      left: 0.85rem;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: var(--mango-gold);
      color: var(--forest-green-deep);
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 1rem;
      box-shadow: 0 8px 18px -6px rgba(15, 53, 30, 0.5);
    }

    .step-body {
      padding: 1.3rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      flex: 1;
    }

    .step-season {
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--leaf-green);
    }

    .step-body h3 {
      font-size: 1.18rem;
    }

    .step-desc {
      font-size: 0.93rem;
      color: var(--ink-primary);
    }

    .step-detail {
      font-size: 0.87rem;
      color: var(--ink-secondary);
      margin-top: auto;
      padding-top: 0.5rem;
      border-top: 1px dashed var(--border-warm);
    }

    .calendar-table {
      overflow: hidden;
    }

    .calendar-row {
      display: grid;
      grid-template-columns: 1.15fr 1.35fr;
      align-items: center;
      gap: 1.25rem;
      padding: 1.35rem 1.5rem;
      border-bottom: 1px solid var(--border-warm);
    }

    .calendar-row:last-child {
      border-bottom: 0;
    }

    .cal-variety h3 {
      font-size: 1.2rem;
    }

    .cal-variety p {
      margin-top: 0.25rem;
      font-size: 0.9rem;
      color: var(--ink-secondary);
    }

    .cal-months {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.75rem;
    }

    .month-cell {
      padding: 0.75rem;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-warm);
      background: var(--cream-light);
      text-align: center;
    }

    .month-name {
      display: block;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--ink-muted);
    }

    .month-badge {
      display: inline-block;
      margin-top: 0.3rem;
      padding: 0.22rem 0.6rem;
      border-radius: var(--radius-pill);
      font-size: 0.8rem;
      font-weight: 700;
    }

    .month-cell[data-status='peak'] .month-badge {
      background: var(--mango-gold);
      color: var(--forest-green-deep);
    }

    .month-cell[data-status='early'] .month-badge,
    .month-cell[data-status='late'] .month-badge {
      background: var(--leaf-green-soft);
      color: var(--forest-green);
    }

    .month-cell[data-status='off'] .month-badge {
      background: rgba(23, 75, 43, 0.08);
      color: var(--ink-muted);
    }

    .standards-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.35rem;
    }

    .standard-card {
      padding: 1.6rem;
      border-radius: var(--radius-md);
      background: var(--surface-white);
      border: 1px solid var(--border-warm);
      box-shadow: var(--shadow-soft);
    }

    .standard-card h3 {
      color: var(--forest-green);
      font-size: 1.24rem;
    }

    .standard-card p {
      margin-top: 0.65rem;
      color: var(--ink-secondary);
    }

    .cta-row {
      margin-top: 2.2rem;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.85rem;
    }

    @media (max-width: 1000px) {
      .steps-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .calendar-row {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 680px) {
      .steps-grid,
      .standards-grid,
      .cal-months {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class FarmingPracticesPage implements OnInit {
  private readonly contentService = inject(SiteContentService);

  readonly brand = computed(() => this.contentService.content().brand);
  readonly ui = computed(() => this.contentService.content().ui);
  readonly practices = computed(() => this.contentService.content().farmingPractices);
  readonly navLabel = computed(
    () => this.contentService.content().navigation.items[4]?.label ?? 'Farming Practices',
  );

  ngOnInit(): void {
    this.contentService.setPageMeta(
      this.practices().metaTitle,
      this.practices().metaDescription,
    );
  }
}
