import { ChangeDetectionStrategy, Component, HostListener, input, output } from '@angular/core';
import { OrchardPhoto } from '@core';

@Component({
  selector: 'app-photo-lightbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './photo-lightbox.component.html',
  styleUrl: './photo-lightbox.component.css',
})
export class PhotoLightboxComponent {
  readonly photo = input<OrchardPhoto | null>(null);
  readonly closeLabel = input<string>('Close lightbox');
  readonly close = output<void>();

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.photo()) {
      this.close.emit();
    }
  }
}
