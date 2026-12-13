import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-filter-pills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './filter-pills.component.html',
  styleUrl: './filter-pills.component.css',
})
export class FilterPillsComponent {
  readonly options = input.required<readonly string[]>();
  readonly active = input.required<string>();
  readonly ariaLabel = input<string>('Filter options');
  readonly select = output<string>();
}
