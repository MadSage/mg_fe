import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { SiteContentService } from '@core';

@Component({
  selector: 'app-regional-corridor-map',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './regional-corridor-map.component.html',
  styleUrl: './regional-corridor-map.component.css',
})
export class RegionalCorridorMapComponent {
  private readonly contentService = inject(SiteContentService);

  readonly brand = this.contentService.brand;
  readonly location = computed(() => this.contentService.content().contact.location);
}
