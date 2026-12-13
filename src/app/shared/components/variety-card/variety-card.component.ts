import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MangoVariety, SiteContentService } from '@core';

@Component({
  selector: 'app-variety-card',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './variety-card.component.html',
  styleUrl: './variety-card.component.css',
})
export class VarietyCardComponent {
  private readonly contentService = inject(SiteContentService);

  readonly variety = input.required<MangoVariety>();
  readonly showDetails = input<boolean>(false);

  readonly ui = this.contentService.ui;
  readonly labels = computed(() => this.contentService.content().mangoes.varietyLabels);
  readonly boxPrice = computed(
    () => this.variety().pricePerKg * this.variety().boxWeightKg,
  );
  readonly queryVarietyName = computed(() => this.variety().name.split(' (')[0]);
  readonly whatsappUrl = computed(() => {
    const item = this.variety();
    const brandName = this.contentService.content().brand.name;
    return this.contentService.buildWhatsappUrl(
      `Hello ${brandName}! I would like to enquire about ${item.name} (${item.currency}${item.pricePerKg}/${item.unit}, min. ${item.boxWeightKg} kg packs).`,
    );
  });
}
