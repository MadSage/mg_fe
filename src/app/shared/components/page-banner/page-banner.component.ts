import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '@core';

@Component({
  selector: 'app-page-banner',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './page-banner.component.html',
  styleUrl: './page-banner.component.css',
})
export class PageBannerComponent {
  private readonly contentService = inject(SiteContentService);
  readonly ui = this.contentService.ui;

  readonly eyebrow = input.required<string>();
  readonly heading = input.required<string>();
  readonly lead = input.required<string>();
  readonly currentLabel = input.required<string>();
}
