import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteContentService } from '@core';
import { SiteFooterComponent, SiteHeaderComponent } from '@shared';

@Component({
  imports: [RouterOutlet, SiteHeaderComponent, SiteFooterComponent],
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly contentService = inject(SiteContentService);
  protected readonly ui = this.contentService.ui;
}
