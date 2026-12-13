import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '@core';

@Component({
  selector: 'app-seasonal-spotlight',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './seasonal-spotlight.component.html',
  styleUrl: './seasonal-spotlight.component.css',
})
export class SeasonalSpotlightComponent {
  private readonly contentService = inject(SiteContentService);

  readonly spotlights = computed(() => this.contentService.content().home.spotlights ?? []);
}
