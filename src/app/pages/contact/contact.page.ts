import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SiteContentService } from '../../core/services/site-content.service';
import { PageBannerComponent } from '../../shared/components/page-banner/page-banner.component';

@Component({
  selector: 'app-contact-page',
  imports: [ReactiveFormsModule, PageBannerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-banner
      [eyebrow]="contactPage().eyebrow"
      [heading]="contactPage().heading"
      [lead]="contactPage().lead"
      [currentLabel]="navLabel()"
    />

    <!-- Contact Cards -->
    <section class="section">
      <div class="container">
        <div class="cards-head">
          <div class="section-header">
            <span class="eyebrow">{{ brand().name }}</span>
            <h2>{{ contactPage().cardsHeading }}</h2>
          </div>
          <span class="demo-note">{{ details().placeholderNote }}</span>
        </div>

        <div class="contact-cards-grid">
          <div class="contact-card card-surface">
            <span class="card-label">{{ labels().phone }}</span>
            <a [href]="details().phoneHref" class="card-value">{{ details().phone }}</a>
          </div>

          <div class="contact-card card-surface highlight-wa">
            <span class="card-label">{{ labels().whatsapp }}</span>
            <a
              [href]="whatsappUrl()"
              target="_blank"
              rel="noopener noreferrer"
              class="card-value"
            >
              {{ details().whatsapp }}
            </a>
            <a
              [href]="whatsappUrl()"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-gold btn-sm wa-btn"
            >
              {{ contactPage().whatsappCardCta }}
            </a>
          </div>

          <div class="contact-card card-surface">
            <span class="card-label">{{ labels().email }}</span>
            <a [href]="'mailto:' + details().email" class="card-value">{{ details().email }}</a>
          </div>

          <div class="contact-card card-surface">
            <span class="card-label">{{ labels().instagram }}</span>
            <a
              [href]="details().instagramUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="card-value"
            >
              {{ details().instagram }}
            </a>
          </div>

          <div class="contact-card card-surface">
            <span class="card-label">{{ labels().address }}</span>
            <span class="card-value">{{ details().address }}</span>
          </div>

          <div class="contact-card card-surface">
            <span class="card-label">{{ labels().workingHours }}</span>
            <span class="card-value">{{ details().workingHours }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Form & Chittoor Orchard Corridor -->
    <section class="section section-alt">
      <div class="container contact-split">
        <div class="form-panel card-surface">
          <span class="eyebrow">{{ details().workingHours }}</span>
          <h2>{{ formCopy().heading }}</h2>
          <p class="panel-sub">{{ formCopy().subheading }}</p>

          @if (messageSent()) {
            <div class="alert-success" role="status">
              <strong>{{ formCopy().successTitle }}</strong>
              <p>{{ formCopy().successMessage }}</p>
            </div>
          }

          <form [formGroup]="contactForm" (ngSubmit)="sendMessage()" novalidate>
            <div class="form-fields">
              <label class="field">
                <span>{{ formCopy().nameLabel }} *</span>
                <input
                  type="text"
                  formControlName="name"
                  [placeholder]="formCopy().namePlaceholder"
                />
              </label>

              <label class="field">
                <span>{{ formCopy().phoneLabel }} *</span>
                <input
                  type="text"
                  formControlName="contact"
                  [placeholder]="formCopy().phonePlaceholder"
                />
              </label>

              <label class="field">
                <span>{{ formCopy().subjectLabel }}</span>
                <input
                  type="text"
                  formControlName="subject"
                  [placeholder]="formCopy().subjectPlaceholder"
                />
              </label>

              <label class="field">
                <span>{{ formCopy().messageLabel }} *</span>
                <textarea
                  rows="4"
                  formControlName="message"
                  [placeholder]="formCopy().messagePlaceholder"
                ></textarea>
              </label>
            </div>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary" [disabled]="contactForm.invalid">
                {{ formCopy().submitLabel }}
              </button>
              <a
                [href]="composeWhatsappMessage()"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-gold"
              >
                {{ formCopy().whatsappSubmitLabel }}
              </a>
            </div>
          </form>
        </div>

        <aside class="location-panel card-surface">
          <span class="eyebrow">{{ location().regionBadge }}</span>
          <h2>{{ location().heading }}</h2>
          <p class="panel-sub">{{ location().subheading }}</p>

          <!-- Clean Bespoke Regional Corridor Visual -->
          <div class="corridor-map" aria-hidden="true">
            <svg viewBox="0 0 420 220" role="img" aria-label="Chittoor Orchard Regional Map">
              <rect width="420" height="220" rx="14" fill="#EEF5E4" stroke="#D5E3C3" stroke-width="2" />
              <path
                d="M 40 165 Q 150 115 210 110 T 380 55"
                fill="none"
                stroke="#E5B224"
                stroke-width="3"
                stroke-dasharray="7 5"
              />
              <path
                d="M 70 48 Q 165 98 210 110 T 345 182"
                fill="none"
                stroke="#5B8431"
                stroke-width="2.5"
              />
              <circle cx="210" cy="110" r="14" fill="#F4C542" stroke="#174B2B" stroke-width="2" />
              <circle cx="210" cy="110" r="24" fill="none" stroke="#E5B224" stroke-opacity="0.55" stroke-width="2" />
              <text x="210" y="148" text-anchor="middle" fill="#174B2B" font-size="11.5" font-weight="700">
                Sunrise Mango Estates · Lakshmipuram
              </text>
              <circle cx="70" cy="48" r="5" fill="#174B2B" />
              <text x="70" y="36" text-anchor="middle" fill="#174B2B" font-size="10" font-weight="600">Bengaluru</text>
              <circle cx="380" cy="55" r="5" fill="#174B2B" />
              <text x="366" y="42" text-anchor="middle" fill="#174B2B" font-size="10" font-weight="600">Tirupati</text>
              <circle cx="345" cy="182" r="5" fill="#174B2B" />
              <text x="345" y="201" text-anchor="middle" fill="#174B2B" font-size="10" font-weight="600">Chennai</text>
            </svg>
          </div>

          <div class="corridors-list">
            @for (c of location().corridors; track c.city) {
              <div class="corridor-item">
                <strong>{{ c.city }}</strong>
                <span>{{ c.distance }} · {{ c.driveTime }}</span>
              </div>
            }
          </div>

          <p class="directions-note">{{ location().directionsNote }}</p>
        </aside>
      </div>
    </section>
  `,
  styles: `
    .cards-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .cards-head .section-header {
      margin-bottom: 0;
    }

    .contact-cards-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.15rem;
    }

    .contact-card {
      padding: 1.35rem;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }

    .highlight-wa {
      border-color: var(--mango-gold);
      background: linear-gradient(180deg, #ffffff 0%, #fffaf0 100%);
    }

    .card-label {
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--leaf-green);
    }

    .card-value {
      font-family: var(--font-display);
      font-size: 1.18rem;
      font-weight: 700;
      color: var(--forest-green);
      text-decoration: none;
      word-break: break-word;
    }

    .wa-btn {
      align-self: flex-start;
      margin-top: 0.35rem;
    }

    .contact-split {
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      gap: 1.65rem;
      align-items: start;
    }

    .form-panel,
    .location-panel {
      padding: clamp(1.4rem, 3vw, 2.2rem);
    }

    .form-panel h2,
    .location-panel h2 {
      font-size: clamp(1.55rem, 2.6vw, 2.1rem);
      margin-top: 0.45rem;
    }

    .panel-sub {
      margin-top: 0.55rem;
      color: var(--ink-secondary);
      margin-bottom: 1.35rem;
    }

    .form-fields {
      display: flex;
      flex-direction: column;
      gap: 0.95rem;
    }

    .form-actions {
      margin-top: 1.25rem;
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .corridor-map svg {
      width: 100%;
      height: auto;
      border-radius: var(--radius-sm);
    }

    .corridors-list {
      margin-top: 1.15rem;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.65rem;
    }

    .corridor-item {
      padding: 0.7rem 0.85rem;
      border-radius: var(--radius-sm);
      background: var(--cream-light);
      border: 1px solid var(--border-warm);
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
    }

    .corridor-item strong {
      color: var(--forest-green);
      font-size: 0.92rem;
    }

    .corridor-item span {
      font-size: 0.82rem;
      color: var(--ink-secondary);
    }

    .directions-note {
      margin-top: 1rem;
      font-size: 0.84rem;
      color: var(--ink-muted);
    }

    @media (max-width: 960px) {
      .contact-cards-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .contact-split {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 600px) {
      .contact-cards-grid,
      .corridors-list {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ContactPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly contentService = inject(SiteContentService);

  readonly brand = computed(() => this.contentService.content().brand);
  readonly details = computed(() => this.contentService.content().contactDetails);
  readonly contactPage = computed(() => this.contentService.content().contact);
  readonly labels = computed(() => this.contactPage().cardLabels);
  readonly formCopy = computed(() => this.contactPage().form);
  readonly location = computed(() => this.contactPage().location);
  readonly navLabel = computed(
    () => this.contentService.content().navigation.items[6]?.label ?? 'Contact Us',
  );
  readonly whatsappUrl = computed(() => this.contentService.buildWhatsappUrl());

  readonly messageSent = signal(false);

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    contact: ['', Validators.required],
    subject: [''],
    message: ['', Validators.required],
  });

  ngOnInit(): void {
    this.contentService.setPageMeta(
      this.contactPage().metaTitle,
      this.contactPage().metaDescription,
    );
  }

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
      'Hello Sunrise Mango Estates!',
      raw.name ? `Name: ${raw.name}` : '',
      raw.subject ? `Topic: ${raw.subject}` : '',
      raw.message ? `Message: ${raw.message}` : '',
    ].filter(Boolean);
    return this.contentService.buildWhatsappUrl(parts.join(' | '));
  }
}
