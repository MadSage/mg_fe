import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavItem, SiteContentService } from '@core';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css',
})
export class NavBarComponent {
  private readonly contentService = inject(SiteContentService);

  /** Optional custom links; defaults cleanly to site-content navigation items. */
  readonly items = input<NavItem[] | null>(null);
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly ariaLabel = input<string>('Primary navigation');
  readonly navigate = output<void>();

  readonly resolvedItems = computed(
    () => this.items() ?? this.contentService.navigation().items,
  );
}
