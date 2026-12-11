import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BuyerType, EnquiryItem, EnquiryStatus } from '../../core/models/site-content.model';
import { EnquiryService } from '../../core/services/enquiry.service';
import { SiteContentService } from '../../core/services/site-content.service';
import { PageBannerComponent } from '../../shared/components/page-banner/page-banner.component';

@Component({
  selector: 'app-bulk-orders-page',
  imports: [ReactiveFormsModule, PageBannerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-banner
      [eyebrow]="bulk().eyebrow"
      [heading]="bulk().heading"
      [lead]="bulk().lead"
      [currentLabel]="navLabel()"
    />

    <!-- Wholesale & Retail Enquiry Form -->
    <section class="section">
      <div class="container form-layout">
        <div class="form-card card-surface">
          <span class="eyebrow">{{ brand().name }}</span>
          <h2>{{ formCopy().heading }}</h2>
          <p class="form-sub">{{ formCopy().subheading }}</p>

          @if (submittedEnquiry(); as saved) {
            <div class="alert-success" role="status">
              <strong>{{ formCopy().successTitle }}</strong>
              <p>
                {{ formCopy().successMessage }}
                ({{ saved.customer }} · {{ saved.requirement }} · {{ saved.quantityDisplay }})
              </p>
            </div>
          }

          @if (validationFailed()) {
            <div class="alert-error" role="alert">
              {{ formCopy().validationError }}
            </div>
          }

          <form [formGroup]="enquiryForm" (ngSubmit)="submitEnquiry()" novalidate>
            <div class="form-grid">
              <label class="field">
                <span>{{ formCopy().customerLabel }} *</span>
                <input
                  type="text"
                  formControlName="customer"
                  [placeholder]="formCopy().customerPlaceholder"
                />
              </label>

              <label class="field">
                <span>{{ formCopy().phoneLabel }}</span>
                <input
                  type="tel"
                  formControlName="phone"
                  [placeholder]="formCopy().phonePlaceholder"
                />
              </label>

              <label class="field">
                <span>{{ formCopy().cityLabel }}</span>
                <input
                  type="text"
                  formControlName="city"
                  [placeholder]="formCopy().cityPlaceholder"
                />
              </label>

              <label class="field">
                <span>{{ formCopy().buyerTypeLabel }}</span>
                <select formControlName="buyerType">
                  @for (opt of formCopy().buyerTypes; track opt.value) {
                    <option [value]="opt.value">{{ opt.label }}</option>
                  }
                </select>
              </label>

              <label class="field">
                <span>{{ formCopy().varietyLabel }} *</span>
                <select formControlName="requirement">
                  @for (v of formCopy().varietyOptions; track v) {
                    <option [value]="v">{{ v }}</option>
                  }
                </select>
              </label>

              <label class="field">
                <span>{{ formCopy().quantityLabel }} *</span>
                <input
                  type="number"
                  min="1"
                  max="50000"
                  formControlName="quantityKg"
                />
              </label>
            </div>

            <div class="preset-bar">
              @for (preset of formCopy().quantityPresetsKg; track preset) {
                <button
                  type="button"
                  class="preset-btn"
                  [class.active]="currentQty() === preset"
                  (click)="applyPreset(preset)"
                >
                  {{ preset.toLocaleString('en-IN') }} kg
                </button>
              }
            </div>

            <label class="field notes-field">
              <span>{{ formCopy().notesLabel }}</span>
              <textarea
                rows="3"
                formControlName="notes"
                [placeholder]="formCopy().notesPlaceholder"
              ></textarea>
            </label>

            <div class="estimate-strip">
              <span>{{ formCopy().estimatedNote }}</span>
              <strong>₹{{ estimatedValue().toLocaleString('en-IN') }}</strong>
            </div>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary">
                {{ formCopy().submitLabel }}
              </button>
              <a
                [href]="formWhatsappUrl()"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-gold"
              >
                {{ formCopy().whatsappSendLabel }}
              </a>
            </div>
          </form>
        </div>

        <aside class="side-summary">
          <div class="summary-card card-surface">
            <span class="eyebrow">{{ brand().locationShort }}</span>
            <h3>{{ ui().demoPricesNote }}</h3>
            <div class="rate-list">
              @for (v of varieties(); track v.id) {
                <div class="rate-item">
                  <span>{{ v.name }}</span>
                  <strong>{{ v.currency }}{{ v.pricePerKg }}{{ ui().perKg }}</strong>
                </div>
              }
            </div>
            <p class="side-hours">
              <strong>{{ contactLabels().workingHours }}:</strong> {{ contact().workingHours }}
            </p>
          </div>
        </aside>
      </div>
    </section>

    <!-- Website Enquiry Management Board -->
    <section class="section section-alt">
      <div class="container">
        <div class="board-header">
          <div class="section-header">
            <span class="eyebrow">{{ ui().demoBrandBadge }}</span>
            <h2>{{ mgmt().heading }}</h2>
            <p>{{ mgmt().subheading }}</p>
          </div>

          <div class="board-stats">
            <div class="mini-stat card-surface">
              <span>Submissions</span>
              <strong>{{ enquiryService.totalCount() }}</strong>
            </div>
            <div class="mini-stat card-surface">
              <span>Total Volume</span>
              <strong>{{ enquiryService.totalKg().toLocaleString('en-IN') }} kg</strong>
            </div>
          </div>
        </div>

        <div class="board-controls">
          <div class="filter-pills" role="group" aria-label="Filter enquiries by buyer type">
            @for (opt of mgmt().filterOptions; track opt) {
              <button
                type="button"
                class="filter-btn"
                [class.active]="segmentFilter() === opt"
                (click)="setSegmentFilter(opt)"
              >
                {{ opt }}
              </button>
            }
          </div>

          <button type="button" class="btn btn-outline btn-sm" (click)="resetEnquiries()">
            {{ mgmt().resetDemoLabel }}
          </button>
        </div>

        <div class="table-wrap card-surface">
          @if (filteredEnquiries().length === 0) {
            <p class="empty-msg">{{ mgmt().emptyState }}</p>
          } @else {
            <table>
              <thead>
                <tr>
                  <th>{{ mgmt().columns.customer }}</th>
                  <th>{{ mgmt().columns.requirement }}</th>
                  <th>{{ mgmt().columns.quantity }}</th>
                  <th>{{ mgmt().columns.type }}</th>
                  <th>{{ mgmt().columns.status }}</th>
                  <th>{{ mgmt().columns.actions }}</th>
                </tr>
              </thead>
              <tbody>
                @for (item of filteredEnquiries(); track item.id) {
                  <tr>
                    <td>
                      <div class="customer-cell">
                        <strong>{{ item.customer }}</strong>
                        <span>{{ item.city }} · {{ item.createdAt }}</span>
                        @if (item.notes) {
                          <small>{{ item.notes }}</small>
                        }
                      </div>
                    </td>
                    <td>{{ item.requirement }}</td>
                    <td><strong>{{ item.quantityDisplay }}</strong></td>
                    <td>
                      <span class="segment-pill" [class.wholesale]="item.buyerType === 'Wholesale'">
                        {{ item.buyerType }}
                      </span>
                    </td>
                    <td>
                      <select
                        [value]="item.status"
                        (change)="updateItemStatus(item.id, $event)"
                        [attr.aria-label]="'Status for ' + item.customer"
                        class="status-select"
                        [attr.data-status]="item.status"
                      >
                        @for (st of mgmt().statusOptions; track st) {
                          <option [value]="st">{{ st }}</option>
                        }
                      </select>
                    </td>
                    <td>
                      <a
                        [href]="buildFollowUpWhatsapp(item)"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn btn-gold btn-sm"
                      >
                        {{ mgmt().whatsappReplyLabel }}
                      </a>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          }
        </div>

        <p class="board-footnote">{{ mgmt().demoNote }}</p>
      </div>
    </section>
  `,
  styles: `
    .form-layout {
      display: grid;
      grid-template-columns: 1.5fr 0.85fr;
      align-items: start;
      gap: 1.75rem;
    }

    .form-card,
    .summary-card {
      padding: clamp(1.4rem, 3vw, 2.2rem);
    }

    .form-card h2 {
      font-size: clamp(1.6rem, 2.8vw, 2.2rem);
      margin-top: 0.45rem;
    }

    .form-sub {
      margin-top: 0.6rem;
      color: var(--ink-secondary);
      margin-bottom: 1.4rem;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
    }

    .preset-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-top: 0.85rem;
    }

    .preset-btn {
      padding: 0.34rem 0.78rem;
      border-radius: var(--radius-pill);
      border: 1px solid var(--border-warm);
      background: var(--surface-white);
      color: var(--forest-green);
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
    }

    .preset-btn.active {
      background: var(--mango-gold);
      border-color: var(--mango-gold);
      color: var(--forest-green-deep);
    }

    .notes-field {
      margin-top: 1rem;
    }

    .estimate-strip {
      margin-top: 1.15rem;
      padding: 0.85rem 1rem;
      border-radius: var(--radius-sm);
      background: var(--leaf-green-soft);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      color: var(--forest-green);
    }

    .estimate-strip strong {
      font-family: var(--font-display);
      font-size: 1.35rem;
    }

    .form-actions {
      margin-top: 1.25rem;
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .summary-card h3 {
      margin-top: 0.55rem;
      font-size: 1.15rem;
    }

    .rate-list {
      margin-top: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .rate-item {
      display: flex;
      justify-content: space-between;
      gap: 0.6rem;
      padding-bottom: 0.55rem;
      border-bottom: 1px dashed var(--border-warm);
      font-size: 0.92rem;
    }

    .side-hours {
      margin-top: 1rem;
      font-size: 0.88rem;
      color: var(--ink-secondary);
    }

    .board-header {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1.25rem;
    }

    .board-stats {
      display: flex;
      gap: 0.9rem;
    }

    .mini-stat {
      padding: 0.85rem 1.2rem;
      min-width: 130px;
    }

    .mini-stat span {
      display: block;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      color: var(--ink-muted);
    }

    .mini-stat strong {
      font-family: var(--font-display);
      font-size: 1.45rem;
      color: var(--forest-green);
    }

    .board-controls {
      margin-top: 1.5rem;
      margin-bottom: 1rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
    }

    .table-wrap {
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 720px;
    }

    th,
    td {
      text-align: left;
      padding: 1rem 1.15rem;
      border-bottom: 1px solid var(--border-warm);
      vertical-align: middle;
    }

    th {
      background: var(--cream-light);
      font-size: 0.78rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--forest-green);
    }

    .customer-cell {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
    }

    .customer-cell span,
    .customer-cell small {
      font-size: 0.8rem;
      color: var(--ink-muted);
    }

    .segment-pill {
      display: inline-block;
      padding: 0.24rem 0.65rem;
      border-radius: var(--radius-pill);
      font-size: 0.78rem;
      font-weight: 700;
      background: var(--leaf-green-soft);
      color: var(--forest-green);
    }

    .segment-pill.wholesale {
      background: var(--mango-gold-soft);
      color: var(--forest-green-deep);
    }

    .status-select {
      padding: 0.38rem 0.65rem;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-warm);
      font-weight: 600;
      font-size: 0.85rem;
      background: var(--cream-light);
    }

    .empty-msg {
      padding: 2rem;
      text-align: center;
      color: var(--ink-muted);
    }

    .board-footnote {
      margin-top: 0.9rem;
      font-size: 0.84rem;
      color: var(--ink-muted);
    }

    @media (max-width: 960px) {
      .form-layout {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 640px) {
      .form-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class BulkOrdersPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly contentService = inject(SiteContentService);
  readonly enquiryService = inject(EnquiryService);

  readonly brand = computed(() => this.contentService.content().brand);
  readonly ui = computed(() => this.contentService.content().ui);
  readonly bulk = computed(() => this.contentService.content().bulkOrders);
  readonly formCopy = computed(() => this.bulk().form);
  readonly mgmt = computed(() => this.bulk().management);
  readonly varieties = computed(() => this.contentService.content().varieties);
  readonly contact = computed(() => this.contentService.content().contactDetails);
  readonly contactLabels = computed(() => this.contentService.content().contact.cardLabels);
  readonly navLabel = computed(
    () => this.contentService.content().navigation.items[5]?.label ?? 'Bulk Orders',
  );

  readonly segmentFilter = signal<'All' | BuyerType>('All');
  readonly submittedEnquiry = signal<EnquiryItem | null>(null);
  readonly validationFailed = signal<boolean>(false);

  readonly enquiryForm = this.fb.nonNullable.group({
    customer: ['', [Validators.required, Validators.minLength(2)]],
    phone: [''],
    city: [''],
    buyerType: ['Retail' as BuyerType, Validators.required],
    requirement: ['Banganapalli', Validators.required],
    quantityKg: [20, [Validators.required, Validators.min(1)]],
    notes: [''],
  });

  readonly currentQty = signal<number>(20);
  readonly currentVariety = signal<string>('Banganapalli');

  readonly estimatedValue = computed(() => {
    const rate = this.contentService.estimateRatePerKg(this.currentVariety());
    return rate * Math.max(1, this.currentQty());
  });

  readonly filteredEnquiries = computed(() => {
    const filter = this.segmentFilter();
    const list = this.enquiryService.enquiries();
    return filter === 'All' ? list : list.filter((item) => item.buyerType === filter);
  });

  readonly formWhatsappUrl = computed(() => {
    const raw = this.enquiryForm.getRawValue();
    const name = raw.customer.trim() || 'Customer';
    return this.contentService.buildWhatsappUrl(
      `Hello Sunrise Mango Estates! Bulk/Order Enquiry from ${name}: ${raw.quantityKg} kg of ${raw.requirement} (${raw.buyerType}). City: ${raw.city || 'N/A'}. ${raw.notes || ''}`,
    );
  });

  ngOnInit(): void {
    this.contentService.setPageMeta(this.bulk().metaTitle, this.bulk().metaDescription);

    const varietyParam = this.route.snapshot.queryParamMap.get('variety');
    const qtyParam = Number(this.route.snapshot.queryParamMap.get('qty'));

    if (varietyParam) {
      const matched = this.formCopy().varietyOptions.find((opt) =>
        opt.toLowerCase().includes(varietyParam.toLowerCase()),
      );
      if (matched) {
        this.enquiryForm.patchValue({ requirement: matched });
        this.currentVariety.set(matched);
      }
    }

    if (!Number.isNaN(qtyParam) && qtyParam >= 1) {
      const buyerType: BuyerType = qtyParam >= 50 ? 'Wholesale' : 'Retail';
      this.enquiryForm.patchValue({ quantityKg: qtyParam, buyerType });
      this.currentQty.set(qtyParam);
    }

    this.enquiryForm.controls.quantityKg.valueChanges.subscribe((val) => {
      this.currentQty.set(Number(val) || 0);
    });
    this.enquiryForm.controls.requirement.valueChanges.subscribe((val) => {
      this.currentVariety.set(val);
    });
  }

  applyPreset(qty: number): void {
    const buyerType: BuyerType = qty >= 50 ? 'Wholesale' : 'Retail';
    this.enquiryForm.patchValue({ quantityKg: qty, buyerType });
    this.currentQty.set(qty);
  }

  submitEnquiry(): void {
    if (this.enquiryForm.invalid) {
      this.validationFailed.set(true);
      this.submittedEnquiry.set(null);
      return;
    }

    this.validationFailed.set(false);
    const val = this.enquiryForm.getRawValue();
    const created = this.enquiryService.addEnquiry({
      customer: val.customer,
      requirement: val.requirement,
      quantityKg: Number(val.quantityKg),
      buyerType: val.buyerType,
      phone: val.phone,
      city: val.city,
      notes: val.notes,
    });

    this.submittedEnquiry.set(created);
    this.enquiryForm.patchValue({ customer: '', phone: '', city: '', notes: '' });
  }

  setSegmentFilter(filter: 'All' | BuyerType): void {
    this.segmentFilter.set(filter);
  }

  updateItemStatus(id: string, event: Event): void {
    const status = (event.target as HTMLSelectElement).value as EnquiryStatus;
    this.enquiryService.updateStatus(id, status);
  }

  resetEnquiries(): void {
    this.enquiryService.resetSampleData();
    this.submittedEnquiry.set(null);
  }

  buildFollowUpWhatsapp(item: EnquiryItem): string {
    return this.contentService.buildWhatsappUrl(
      `Hello ${item.customer}, thank you for your Sunrise Mango Estates enquiry for ${item.quantityDisplay} of ${item.requirement}. Current status: ${item.status}.`,
    );
  }
}
