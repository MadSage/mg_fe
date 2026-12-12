import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SiteContentService } from '../../core/services/site-content.service';
import { PageBannerComponent } from '../../shared/components/page-banner/page-banner.component';
import { VarietyCardComponent } from '../../shared/components/variety-card/variety-card.component';

@Component({
  selector: 'app-mangoes-page',
  imports: [RouterLink, PageBannerComponent, VarietyCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-banner
      [eyebrow]="mangoes().eyebrow"
      [heading]="mangoes().heading"
      [lead]="mangoes().lead"
      [currentLabel]="navLabel()"
    />

    <section class="section">
      <div class="container">
        <div class="toolbar">
          <div class="filter-pills" role="group" aria-label="Filter mango varieties">
            @for (filter of mangoes().filters; track filter) {
              <button
                type="button"
                class="filter-btn"
                [class.active]="activeFilter() === filter"
                (click)="setFilter(filter)"
              >
                {{ filter }}
              </button>
            }
          </div>

          <span class="demo-note">{{ ui().demoPricesNote }}</span>
        </div>

        <div class="catalog-grid">
          @for (variety of filteredVarieties(); track variety.id) {
            <app-variety-card [variety]="variety" [showDetails]="true" />
          }
        </div>
      </div>
    </section>

    <!-- Box & Price Estimator -->
    <section class="section section-alt">
      <div class="container">
        <div class="estimator-card card-surface">
          <div class="estimator-info">
            <span class="eyebrow">{{ brand().tagline }}</span>
            <h2>{{ calculator().heading }}</h2>
            <p>{{ calculator().subheading }}</p>

            <div class="calc-controls">
              <label class="field">
                <span>{{ calculator().varietyLabel }}</span>
                <select
                  [value]="selectedVarietyId()"
                  (change)="onVarietyChange($event)"
                >
                  @for (item of varieties(); track item.id) {
                    <option [value]="item.id">
                      {{ item.name }} ({{ item.currency }}{{ item.pricePerKg }}{{ ui().perKg }})
                    </option>
                  }
                </select>
              </label>

              <div class="field">
                <label for="calc-qty">{{ calculator().quantityLabel }}</label>
                <div class="qty-row">
                  <input
                    id="calc-qty"
                    type="number"
                    min="1"
                    max="5000"
                    [value]="quantityKg()"
                    (input)="onQtyInput($event)"
                  />
                  <div class="preset-chips">
                    @for (preset of calculator().presetBoxes; track preset) {
                      <button
                        type="button"
                        class="preset-chip"
                        [class.active]="quantityKg() === preset"
                        (click)="setQuantity(preset)"
                      >
                        {{ preset }} kg
                      </button>
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="estimator-summary">
            <span class="summary-eyebrow">{{ selectedVariety().name }}</span>
            <div class="summary-total">
              {{ selectedVariety().currency }}{{ estimatedTotal().toLocaleString('en-IN') }}
            </div>
            <p class="summary-label">{{ calculator().estimatedTotalLabel }}</p>
            <p class="summary-boxes">
              {{ quantityKg() }} kg · ~{{ boxCount() }} × {{ selectedVariety().boxWeightKg }} kg boxes
              ({{ selectedVariety().currency }}{{ selectedVariety().pricePerKg }}{{ ui().perKg }})
            </p>

            <div class="summary-actions">
              <a
                routerLink="/bulk-orders"
                [queryParams]="{ variety: queryVarietyName(), qty: quantityKg() }"
                class="btn btn-gold"
              >
                {{ calculator().proceedToBulkLabel }}
              </a>
              <a
                [href]="estimatorWhatsappUrl()"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline-light"
              >
                {{ calculator().whatsappOrderLabel }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .catalog-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.5rem;
    }

    .estimator-card {
      display: grid;
      grid-template-columns: 1.25fr 0.95fr;
      overflow: hidden;
    }

    .estimator-info {
      padding: clamp(1.5rem, 3.5vw, 2.5rem);
    }

    .estimator-info h2 {
      font-size: clamp(1.6rem, 2.6vw, 2.15rem);
      margin-top: 0.45rem;
    }

    .estimator-info > p {
      margin-top: 0.65rem;
      color: var(--ink-secondary);
    }

    .calc-controls {
      margin-top: 1.45rem;
      display: flex;
      flex-direction: column;
      gap: 1.1rem;
    }

    .field select,
    .field input {
      font-weight: 600;
    }

    .qty-row {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .preset-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }

    .preset-chip {
      padding: 0.35rem 0.8rem;
      border-radius: var(--radius-pill);
      border: 1px solid var(--border-warm);
      background: var(--surface-white);
      color: var(--forest-green);
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
    }

    .preset-chip.active {
      background-color: var(--mango-gold);
      border-color: var(--mango-gold);
      color: var(--forest-green-deep);
    }

    .estimator-summary {
      background: linear-gradient(155deg, var(--cream-light) 0%, var(--mango-gold-soft) 100%);
      color: var(--ink-primary);
      border-left: 1px solid var(--border-warm);
      padding: clamp(1.5rem, 3.5vw, 2.5rem);
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .summary-eyebrow {
      color: var(--leaf-green);
      font-weight: 700;
      font-size: 0.86rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .summary-total {
      font-family: var(--font-display);
      font-size: clamp(2.4rem, 4vw, 3.25rem);
      font-weight: 700;
      color: var(--forest-green);
      margin-top: 0.35rem;
      line-height: 1.1;
    }

    .summary-label {
      margin-top: 0.35rem;
      font-size: 0.9rem;
      color: var(--ink-secondary);
    }

    .summary-boxes {
      margin-top: 0.85rem;
      font-size: 0.92rem;
      color: var(--forest-green);
      font-weight: 600;
    }

    .summary-actions {
      margin-top: 1.45rem;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    @media (max-width: 900px) {
      .catalog-grid,
      .estimator-card {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class MangoesPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly contentService = inject(SiteContentService);

  readonly brand = computed(() => this.contentService.content().brand);
  readonly ui = computed(() => this.contentService.content().ui);
  readonly mangoes = computed(() => this.contentService.content().mangoes);
  readonly calculator = computed(() => this.mangoes().calculator);
  readonly varieties = computed(() => this.contentService.content().varieties);
  readonly navLabel = computed(
    () => this.contentService.content().navigation.items[2]?.label ?? 'Our Mangoes',
  );

  readonly activeFilter = signal<string>('All');
  readonly selectedVarietyId = signal<string>('banganapalli');
  readonly quantityKg = signal<number>(5);

  readonly filteredVarieties = computed(() => {
    const filter = this.activeFilter();
    const list = this.varieties();
    if (filter === 'All') {
      return list;
    }
    return list.filter((item) =>
      item.tags.some((tag) => tag.toLowerCase().includes(filter.toLowerCase())),
    );
  });

  readonly selectedVariety = computed(() => {
    const id = this.selectedVarietyId();
    return this.varieties().find((v) => v.id === id) ?? this.varieties()[0];
  });

  readonly estimatedTotal = computed(
    () => this.selectedVariety().pricePerKg * this.quantityKg(),
  );

  readonly boxCount = computed(() => {
    const weight = this.selectedVariety().boxWeightKg || 5;
    return +(this.quantityKg() / weight).toFixed(1);
  });

  readonly queryVarietyName = computed(() =>
    this.selectedVariety().name.split(' (')[0],
  );

  readonly estimatorWhatsappUrl = computed(() => {
    const v = this.selectedVariety();
    const qty = this.quantityKg();
    return this.contentService.buildWhatsappUrl(
      `Hello Sunrise Mango Estates! I'd like to order ${qty} kg of ${v.name} (est. ${v.currency}${this.estimatedTotal().toLocaleString('en-IN')}).`,
    );
  });

  ngOnInit(): void {
    this.contentService.setPageMeta(this.mangoes().metaTitle, this.mangoes().metaDescription);
    const paramVariety = this.route.snapshot.queryParamMap.get('variety');
    if (paramVariety && this.varieties().some((v) => v.id === paramVariety)) {
      this.selectedVarietyId.set(paramVariety);
    }
  }

  setFilter(filter: string): void {
    this.activeFilter.set(filter);
  }

  onVarietyChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.selectedVarietyId.set(target.value);
  }

  onQtyInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const parsed = Number(target.value);
    if (!Number.isNaN(parsed) && parsed > 0) {
      this.quantityKg.set(Math.min(5000, Math.round(parsed)));
    }
  }

  setQuantity(qty: number): void {
    this.quantityKg.set(qty);
  }
}
