import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal, viewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SiteContentService } from '@core';
import { PageBannerComponent } from '@shared';
import { BulkEnquiryFormComponent } from './components/bulk-enquiry-form/bulk-enquiry-form.component';
import { EnquiryBoardComponent } from './components/enquiry-board/enquiry-board.component';

@Component({
  selector: 'app-bulk-orders-page',
  imports: [PageBannerComponent, BulkEnquiryFormComponent, EnquiryBoardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bulk-orders.page.html',
  styleUrl: './bulk-orders.page.css',
})
export class BulkOrdersPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly contentService = inject(SiteContentService);

  private readonly enquiryFormRef = viewChild(BulkEnquiryFormComponent);

  readonly bulk = computed(() => this.contentService.content().bulkOrders);
  readonly navLabel = computed(() =>
    this.contentService.navLabel('/bulk-orders', 'Bulk Orders'),
  );

  readonly initialVariety = signal<string | null>(null);
  readonly initialQty = signal<number | null>(null);

  ngOnInit(): void {
    this.contentService.setPageMeta(this.bulk().metaTitle, this.bulk().metaDescription);

    const varietyParam = this.route.snapshot.queryParamMap.get('variety');
    const qtyParam = Number(this.route.snapshot.queryParamMap.get('qty'));

    if (varietyParam) {
      this.initialVariety.set(varietyParam);
    }
    if (!Number.isNaN(qtyParam) && qtyParam >= 8) {
      this.initialQty.set(qtyParam);
    }
  }

  onBoardReset(): void {
    this.enquiryFormRef()?.clearFeedback();
  }
}
