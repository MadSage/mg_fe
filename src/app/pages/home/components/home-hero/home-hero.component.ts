import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '@core';
import { BrandSealComponent } from '@shared';

@Component({
  selector: 'app-home-hero',
  imports: [RouterLink, BrandSealComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-hero.component.html',
  styleUrl: './home-hero.component.css',
})
export class HomeHeroComponent {
  private readonly contentService = inject(SiteContentService);

  readonly brand = this.contentService.brand;
  readonly hero = computed(() => this.contentService.content().home.hero);
  readonly heroWhatsappUrl = computed(() =>
    this.contentService.buildWhatsappUrl(this.hero().whatsappGreeting),
  );
}
