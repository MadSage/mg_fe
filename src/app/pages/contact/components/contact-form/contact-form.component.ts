import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SiteContentService } from '@core';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.css',
})
export class ContactFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly contentService = inject(SiteContentService);

  readonly brand = this.contentService.brand;
  readonly details = this.contentService.contactDetails;
  readonly formCopy = computed(() => this.contentService.content().contact.form);

  readonly messageSent = signal(false);

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    contact: ['', Validators.required],
    subject: [''],
    message: ['', Validators.required],
  });

  sendMessage(): void {
    if (this.contactForm.invalid) {
      return;
    }
    this.messageSent.set(true);
    this.contactForm.reset();
  }

  composeWhatsappMessage(): string {
    const raw = this.contactForm.getRawValue();
    const parts = [
      `Hello ${this.brand().name}!`,
      raw.name ? `Name: ${raw.name}` : '',
      raw.subject ? `Topic: ${raw.subject}` : '',
      raw.message ? `Message: ${raw.message}` : '',
    ].filter(Boolean);
    return this.contentService.buildWhatsappUrl(parts.join(' | '));
  }
}
