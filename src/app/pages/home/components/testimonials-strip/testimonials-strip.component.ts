import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { SiteContentService } from '@core';

@Component({
  selector: 'app-testimonials-strip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './testimonials-strip.component.html',
  styleUrl: './testimonials-strip.component.css',
})
export class TestimonialsStripComponent {
  private readonly contentService = inject(SiteContentService);

  readonly testimonials = computed(() => this.contentService.content().home.testimonials);
}
