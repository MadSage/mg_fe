import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SiteContentService } from '@core';
import { FilterPillsComponent, PageBannerComponent, VarietyCardComponent } from '@shared';
import { PriceEstimatorComponent } from './components/price-estimator/price-estimator.component';

@Component({
  selector: 'app-mangoes-page',
  imports: [PageBannerComponent, VarietyCardComponent, FilterPillsComponent, PriceEstimatorComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './mangoes.page.html',
  styleUrl: './mangoes.page.css',
})
export class MangoesPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly contentService = inject(SiteContentService);

  readonly ui = this.contentService.ui;
  readonly varieties = this.contentService.varieties;
  readonly mangoes = computed(() => this.contentService.content().mangoes);
  readonly navLabel = computed(() =>
    this.contentService.navLabel('/mangoes', 'Our Mangoes'),
  );

  readonly activeFilter = signal<string>('All');
  readonly initialVarietyId = signal<string | null>(null);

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

  ngOnInit(): void {
    this.contentService.setPageMeta(this.mangoes().metaTitle, this.mangoes().metaDescription);
    const paramVariety = this.route.snapshot.queryParamMap.get('variety');
    if (paramVariety) {
      this.initialVarietyId.set(paramVariety);
    }
  }

  setFilter(filter: string): void {
    this.activeFilter.set(filter);
  }
}
