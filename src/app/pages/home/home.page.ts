import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '@core';
import { VarietyCardComponent } from '@shared';
import { HomeHeroComponent } from './components/home-hero/home-hero.component';
import { SeasonalSpotlightComponent } from './components/seasonal-spotlight/seasonal-spotlight.component';
import { StatsLedgerComponent } from './components/stats-ledger/stats-ledger.component';
import { TestimonialsStripComponent } from './components/testimonials-strip/testimonials-strip.component';

@Component({
  selector: 'app-home-page',
  imports: [
    RouterLink,
    VarietyCardComponent,
    HomeHeroComponent,
    StatsLedgerComponent,
    SeasonalSpotlightComponent,
    TestimonialsStripComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.page.html',
  styleUrl: './home.page.css',
})
export class HomePage implements OnInit {
  private readonly contentService = inject(SiteContentService);

  readonly ui = this.contentService.ui;
  readonly varieties = this.contentService.varieties;
  readonly home = computed(() => this.contentService.content().home);
  readonly aboutPreview = computed(() => this.home().aboutPreview);
  readonly featured = computed(() => this.home().featuredMangoes);
  readonly practices = computed(() => this.home().practicesTeaser);
  readonly bulkBanner = computed(() => this.home().bulkBanner);
  readonly primaryVarieties = computed(() => this.varieties().slice(0, 4));
  readonly specialtyVarieties = computed(() => this.varieties().slice(4));

  ngOnInit(): void {
    this.contentService.setPageMeta(this.home().metaTitle, this.home().metaDescription);
  }
}
