import { ChangeDetectionStrategy, Component, computed, inject, output, signal } from '@angular/core';
import { BuyerType, EnquiryItem, EnquiryService, EnquiryStatus, SiteContentService } from '@core';
import { FilterPillsComponent, InNumberPipe } from '@shared';

@Component({
  selector: 'app-enquiry-board',
  imports: [FilterPillsComponent, InNumberPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './enquiry-board.component.html',
  styleUrl: './enquiry-board.component.css',
})
export class EnquiryBoardComponent {
  private readonly contentService = inject(SiteContentService);
  readonly enquiryService = inject(EnquiryService);

  readonly reset = output<void>();

  readonly brand = this.contentService.brand;
  readonly ui = this.contentService.ui;
  readonly mgmt = computed(() => this.contentService.content().bulkOrders.management);

  readonly segmentFilter = signal<'All' | BuyerType>('All');

  readonly filteredEnquiries = computed(() => {
    const filter = this.segmentFilter();
    const list = this.enquiryService.enquiries();
    return filter === 'All' ? list : list.filter((item) => item.buyerType === filter);
  });

  setSegmentFilter(filter: string): void {
    this.segmentFilter.set(filter as 'All' | BuyerType);
  }

  updateItemStatus(id: string, event: Event): void {
    const status = (event.target as HTMLSelectElement).value as EnquiryStatus;
    this.enquiryService.updateStatus(id, status);
  }

  resetEnquiries(): void {
    this.enquiryService.resetSampleData();
    this.reset.emit();
  }

  buildFollowUpWhatsapp(item: EnquiryItem): string {
    return this.contentService.buildWhatsappUrl(
      `Hello ${item.customer}, thank you for your ${this.brand().name} enquiry for ${item.quantityDisplay} of ${item.requirement}. Current status: ${item.status}.`,
    );
  }
}
