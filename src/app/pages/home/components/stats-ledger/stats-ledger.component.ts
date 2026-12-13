import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { SiteContentService } from '@core';
import { AnimatedCounterComponent } from '@shared';

@Component({
  selector: 'app-stats-ledger',
  imports: [AnimatedCounterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stats-ledger.component.html',
  styleUrl: './stats-ledger.component.css',
})
export class StatsLedgerComponent {
  private readonly contentService = inject(SiteContentService);

  readonly brand = this.contentService.brand;
  readonly stats = this.contentService.stats;
  readonly home = computed(() => this.contentService.content().home);
}
