import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '@core';
import { PageBannerComponent } from '@shared';

@Component({
  selector: 'app-farming-practices-page',
  imports: [RouterLink, PageBannerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './farming-practices.page.html',
  styleUrl: './farming-practices.page.css',
})
export class FarmingPracticesPage implements OnInit {
  private readonly contentService = inject(SiteContentService);

  readonly brand = this.contentService.brand;
  readonly ui = this.contentService.ui;
  readonly practices = computed(() => this.contentService.content().farmingPractices);
  readonly navLabel = computed(() =>
    this.contentService.navLabel('/farming-practices', 'Farming Practices'),
  );

  ngOnInit(): void {
    this.contentService.setPageMeta(
      this.practices().metaTitle,
      this.practices().metaDescription,
    );
  }
}
