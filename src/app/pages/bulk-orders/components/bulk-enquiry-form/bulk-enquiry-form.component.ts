import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BuyerType, EnquiryItem, EnquiryService, SiteContentService } from '@core';
import { InNumberPipe } from '@shared';

@Component({
  selector: 'app-bulk-enquiry-form',
  imports: [ReactiveFormsModule, InNumberPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bulk-enquiry-form.component.html',
  styleUrl: './bulk-enquiry-form.component.css',
})
export class BulkEnquiryFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly contentService = inject(SiteContentService);
  private readonly enquiryService = inject(EnquiryService);

  readonly initialVariety = input<string | null>(null);
  readonly initialQty = input<number | null>(null);

  readonly brand = this.contentService.brand;
  readonly ui = this.contentService.ui;
  readonly varieties = this.contentService.varieties;
  readonly contact = this.contentService.contactDetails;
  readonly contactLabels = computed(() => this.contentService.content().contact.cardLabels);
  readonly formCopy = computed(() => this.contentService.content().bulkOrders.form);

  readonly submittedEnquiry = signal<EnquiryItem | null>(null);
  readonly validationFailed = signal<boolean>(false);
  readonly currentQty = signal<number>(8);
  readonly currentVariety = signal<string>('Banganapalli');

  readonly enquiryForm = this.fb.nonNullable.group({
    customer: ['', [Validators.required, Validators.minLength(2)]],
    phone: [''],
    city: [''],
    buyerType: ['Retail' as BuyerType, Validators.required],
    requirement: ['Banganapalli', Validators.required],
    quantityKg: [8, [Validators.required, Validators.min(8)]],
    notes: [''],
  });

  readonly estimatedValue = computed(() => {
    const rate = this.contentService.estimateRatePerKg(this.currentVariety());
    return rate * Math.max(1, this.currentQty());
  });

  readonly formWhatsappUrl = computed(() => {
    const raw = this.enquiryForm.getRawValue();
    const name = raw.customer.trim() || 'Customer';
    return this.contentService.buildWhatsappUrl(
      `Hello ${this.brand().name}! Bulk/Order Enquiry from ${name}: ${raw.quantityKg} kg of ${raw.requirement} (${raw.buyerType}). City: ${raw.city || 'N/A'}. ${raw.notes || ''}`,
    );
  });

  constructor() {
    effect(() => {
      const varietyParam = this.initialVariety();
      if (varietyParam) {
        const matched = this.formCopy().varietyOptions.find((opt) =>
          opt.toLowerCase().includes(varietyParam.toLowerCase()),
        );
        if (matched) {
          this.enquiryForm.patchValue({ requirement: matched });
          this.currentVariety.set(matched);
        }
      }

      const qtyParam = this.initialQty();
      if (qtyParam !== null && !Number.isNaN(qtyParam) && qtyParam >= 8) {
        const buyerType: BuyerType = qtyParam >= 50 ? 'Wholesale' : 'Retail';
        this.enquiryForm.patchValue({ quantityKg: qtyParam, buyerType });
        this.currentQty.set(qtyParam);
      }
    });
  }

  ngOnInit(): void {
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

  clearFeedback(): void {
    this.submittedEnquiry.set(null);
  }
}
