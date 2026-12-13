import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { SiteContentService } from '@core';

@Component({
  selector: 'app-brand-seal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './brand-seal.component.html',
  styleUrl: './brand-seal.component.css',
})
export class BrandSealComponent {
  private readonly contentService = inject(SiteContentService);
  readonly brand = this.contentService.brand;

  readonly variant = input<'lockup' | 'crest'>('lockup');
  readonly size = input<number>(44);
  readonly light = input<boolean>(false);
}
