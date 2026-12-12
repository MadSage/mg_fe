import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MangoVariety } from '../../../core/models/site-content.model';
import { SiteContentService } from '../../../core/services/site-content.service';

@Component({
  selector: 'app-variety-card',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="variety-card card-surface">
      <div class="media-wrap">
        <img
          [src]="variety().image"
          [alt]="variety().imageAlt"
          loading="lazy"
          width="800"
          height="600"
        />
        <span class="variety-badge">{{ variety().badge }}</span>
        <span class="price-pill">
          {{ variety().currency }}{{ variety().pricePerKg }}{{ ui().perKg }}
        </span>
      </div>

      <div class="card-body">
        <div class="title-row">
          <h3>{{ variety().name }}</h3>
          <span class="harvest-tag">{{ variety().harvestWindow }}</span>
        </div>

        <p class="short-desc">{{ variety().shortDescription }}</p>

        @if (showDetails()) {
          <p class="tasting-notes">{{ variety().tastingNotes }}</p>
          <div class="meta-grid">
            <div>
              <span class="meta-label">{{ labels().packOption }}</span>
              <span class="meta-value">{{ variety().boxWeightKg }} {{ variety().unit }} ({{ variety().currency }}{{ boxPrice() }})</span>
            </div>
            <div>
              <span class="meta-label">{{ labels().origin }}</span>
              <span class="meta-value">{{ variety().originNote }}</span>
            </div>
          </div>
        }

        <div class="tags-row">
          @for (tag of variety().tags; track tag) {
            <span class="pill-badge">{{ tag }}</span>
          }
        </div>

        <div class="actions-row">
          <a
            [href]="whatsappUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-gold btn-sm"
          >
            {{ labels().enquireVariety }}
          </a>
          <a
            routerLink="/bulk-orders"
            [queryParams]="{ variety: queryVarietyName() }"
            class="btn btn-outline btn-sm"
          >
            {{ labels().bulkOrderVariety }}
          </a>
        </div>
      </div>
    </article>
  `,
  styles: `
    .variety-card {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      height: 100%;
      transition: transform var(--transition-base), box-shadow var(--transition-base);
    }

    .variety-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-card);
    }

    .media-wrap {
      position: relative;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      background-color: var(--cream);
    }

    .media-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .variety-card:hover .media-wrap img {
      transform: scale(1.04);
    }

    .variety-badge {
      position: absolute;
      top: 0.9rem;
      left: 0.9rem;
      padding: 0.32rem 0.78rem;
      border-radius: var(--radius-pill);
      background: rgba(255, 253, 247, 0.93);
      color: var(--forest-green);
      border: 1px solid rgba(23, 75, 43, 0.14);
      font-size: 0.76rem;
      font-weight: 700;
      backdrop-filter: blur(6px);
    }

    .price-pill {
      position: absolute;
      bottom: 0.9rem;
      right: 0.9rem;
      padding: 0.42rem 0.92rem;
      border-radius: var(--radius-pill);
      background: var(--mango-gold);
      color: var(--forest-green-deep);
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 1.05rem;
      box-shadow: 0 8px 20px -6px rgba(15, 53, 30, 0.45);
    }

    .card-body {
      padding: 1.35rem;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
      flex: 1;
    }

    .title-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.75rem;
    }

    .title-row h3 {
      font-size: 1.32rem;
    }

    .harvest-tag {
      flex-shrink: 0;
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--leaf-green);
    }

    .short-desc {
      font-weight: 600;
      color: var(--ink-primary);
      font-size: 0.96rem;
    }

    .tasting-notes {
      color: var(--ink-secondary);
      font-size: 0.92rem;
    }

    .meta-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.75rem;
      padding: 0.75rem;
      border-radius: var(--radius-sm);
      background: var(--cream-light);
      border: 1px solid var(--border-warm);
    }

    .meta-label {
      display: block;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--ink-muted);
    }

    .meta-value {
      display: block;
      font-size: 0.86rem;
      font-weight: 600;
      color: var(--forest-green);
      margin-top: 0.15rem;
    }

    .tags-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }

    .actions-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      margin-top: auto;
      padding-top: 0.4rem;
    }
  `,
})
export class VarietyCardComponent {
  private readonly contentService = inject(SiteContentService);

  readonly variety = input.required<MangoVariety>();
  readonly showDetails = input<boolean>(false);

  readonly ui = computed(() => this.contentService.content().ui);
  readonly labels = computed(() => this.contentService.content().mangoes.varietyLabels);
  readonly boxPrice = computed(
    () => this.variety().pricePerKg * this.variety().boxWeightKg,
  );
  readonly queryVarietyName = computed(() => this.variety().name.split(' (')[0]);
  readonly whatsappUrl = computed(() => {
    const item = this.variety();
    return this.contentService.buildWhatsappUrl(
      `Hello Sunrise Mango Estates! I would like to enquire about ${item.name} (${item.currency}${item.pricePerKg}/${item.unit}, ${item.boxWeightKg} kg boxes).`,
    );
  });
}
