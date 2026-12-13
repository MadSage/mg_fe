import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService, formatInNumber } from '@core';
import { InNumberPipe } from '@shared';

@Component({
  selector: 'app-price-estimator',
  imports: [RouterLink, InNumberPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './price-estimator.component.html',
  styleUrl: './price-estimator.component.css',
})
export class PriceEstimatorComponent {
  private readonly contentService = inject(SiteContentService);

  readonly initialVarietyId = input<string | null>(null);

  readonly brand = this.contentService.brand;
  readonly ui = this.contentService.ui;
  readonly varieties = this.contentService.varieties;
  readonly calculator = computed(() => this.contentService.content().mangoes.calculator);

  readonly selectedVarietyId = signal<string>('banganapalli');
  readonly quantityKg = signal<number>(8);

  readonly selectedVariety = computed(() => {
    const id = this.selectedVarietyId();
    return this.varieties().find((v) => v.id === id) ?? this.varieties()[0];
  });

  readonly estimatedTotal = computed(
    () => this.selectedVariety().pricePerKg * this.quantityKg(),
  );

  readonly boxCount = computed(() => {
    const weight = this.selectedVariety().boxWeightKg || 8;
    return +(this.quantityKg() / weight).toFixed(1);
  });

  readonly queryVarietyName = computed(() => this.selectedVariety().name.split(' (')[0]);

  readonly estimatorWhatsappUrl = computed(() => {
    const v = this.selectedVariety();
    const qty = this.quantityKg();
    return this.contentService.buildWhatsappUrl(
      `Hello ${this.brand().name}! I'd like to order ${qty} kg of ${v.name} (est. ${v.currency}${formatInNumber(this.estimatedTotal())}).`,
    );
  });

  constructor() {
    effect(() => {
      const requested = this.initialVarietyId();
      if (requested && this.varieties().some((v) => v.id === requested)) {
        this.selectedVarietyId.set(requested);
      }
    });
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
