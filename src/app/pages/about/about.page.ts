import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '@core';
import { BrandSealComponent, PageBannerComponent } from '@shared';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, PageBannerComponent, BrandSealComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.page.html',
  styleUrl: './about.page.css',
})
export class AboutPage implements OnInit {
  private readonly contentService = inject(SiteContentService);

  readonly brand = this.contentService.brand;
  readonly ui = this.contentService.ui;
  readonly home = computed(() => this.contentService.content().home);
  readonly about = computed(() => this.contentService.content().about);
  readonly navLabel = computed(() =>
    this.contentService.navLabel('/about', 'About Us'),
  );

  ngOnInit(): void {
    this.contentService.setPageMeta(this.about().metaTitle, this.about().metaDescription);
  }
}
