import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '../../core/services/site-content.service';
import { BrandSealComponent } from '../../shared/components/brand-seal/brand-seal.component';
import { PageBannerComponent } from '../../shared/components/page-banner/page-banner.component';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, PageBannerComponent, BrandSealComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-banner
      [eyebrow]="about().eyebrow"
      [heading]="about().heading"
      [lead]="about().lead"
      [currentLabel]="navLabel()"
    />

    <!-- Farm Story -->
    <section class="section">
      <div class="container story-grid">
        <div class="story-copy">
          <span class="eyebrow">{{ brand().established }} · {{ brand().locationShort }}</span>
          <h2>{{ about().storyHeading }}</h2>

          <div class="story-paragraphs">
            @for (para of about().storyParagraphs; track para) {
              <p>{{ para }}</p>
            }
          </div>

          <div class="story-actions">
            <a routerLink="/mangoes" class="btn btn-primary">{{ ui().exploreMangoes }}</a>
            <a routerLink="/farming-practices" class="btn btn-outline">
              {{ home().practicesTeaser.ctaPrimary }}
            </a>
          </div>
        </div>

        <div class="story-visual">
          <div class="story-photo-card card-surface">
            <img
              [src]="about().storyImage"
              [alt]="about().storyImageAlt"
              loading="lazy"
              width="1152"
              height="864"
            />
            <div class="seal-overlay">
              <app-brand-seal variant="crest" [size]="116" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Farm Profile Specification Grid -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">{{ brand().name }}</span>
          <h2>{{ about().profileHeading }}</h2>
          <p>{{ about().profileSubheading }}</p>
        </div>

        <div class="profile-grid">
          @for (field of about().farmProfile; track field.label) {
            <div class="profile-item card-surface">
              <span class="profile-label">{{ field.label }}</span>
              <span class="profile-value">{{ field.value }}</span>
            </div>
          }
        </div>

        <div class="profile-disclaimer">
          <span class="demo-note">{{ about().profileDisclaimer }}</span>
        </div>
      </div>
    </section>

    <!-- Milestones -->
    <section class="section">
      <div class="container">
        <div class="section-header centered">
          <span class="eyebrow">{{ brand().sealMotto }}</span>
          <h2>{{ about().milestonesHeading }}</h2>
        </div>

        <div class="milestones-grid">
          @for (milestone of about().milestones; track milestone.year) {
            <article class="milestone-card card-surface">
              <span class="milestone-year">{{ milestone.year }}</span>
              <h3>{{ milestone.title }}</h3>
              <p>{{ milestone.description }}</p>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Orchard Pillars -->
    <section class="section section-forest">
      <div class="container">
        <div class="section-header centered">
          <span class="eyebrow">{{ brand().name }}</span>
          <h2>{{ about().pillarsHeading }}</h2>
        </div>

        <div class="pillars-grid">
          @for (pillar of about().pillars; track pillar.title) {
            <article class="pillar-card">
              <h3>{{ pillar.title }}</h3>
              <p>{{ pillar.description }}</p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .story-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.95fr;
      align-items: center;
      gap: clamp(2rem, 4.5vw, 3.8rem);
    }

    .story-copy h2 {
      font-size: clamp(1.85rem, 3.2vw, 2.55rem);
      margin-top: 0.55rem;
    }

    .story-paragraphs {
      margin-top: 1.15rem;
      display: flex;
      flex-direction: column;
      gap: 0.95rem;
      color: var(--ink-secondary);
      font-size: 1.02rem;
    }

    .story-actions {
      margin-top: 1.6rem;
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .story-photo-card {
      position: relative;
      overflow: hidden;
      padding: 0.65rem;
    }

    .story-photo-card img {
      width: 100%;
      aspect-ratio: 4 / 3;
      object-fit: cover;
      border-radius: var(--radius-sm);
    }

    .seal-overlay {
      position: absolute;
      right: 1.25rem;
      bottom: 1.25rem;
    }

    .profile-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.9rem;
    }

    .profile-item {
      padding: 1rem 1.25rem;
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 1rem;
    }

    .profile-label {
      font-size: 0.84rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--leaf-green);
    }

    .profile-value {
      font-weight: 700;
      color: var(--forest-green);
      text-align: right;
    }

    .profile-disclaimer {
      margin-top: 1.4rem;
    }

    .milestones-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1.25rem;
    }

    .milestone-card {
      padding: 1.45rem;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }

    .milestone-year {
      display: inline-flex;
      align-self: flex-start;
      padding: 0.28rem 0.72rem;
      border-radius: var(--radius-pill);
      background-color: var(--mango-gold);
      color: var(--forest-green-deep);
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 0.95rem;
    }

    .milestone-card h3 {
      font-size: 1.18rem;
    }

    .milestone-card p {
      font-size: 0.92rem;
      color: var(--ink-secondary);
    }

    .pillars-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.35rem;
    }

    .pillar-card {
      padding: 1.6rem;
      border-radius: var(--radius-md);
      background: var(--surface-white);
      border: 1px solid var(--border-warm);
      box-shadow: var(--shadow-soft);
    }

    .pillar-card h3 {
      color: var(--forest-green);
      font-size: 1.25rem;
    }

    .pillar-card p {
      margin-top: 0.65rem;
      color: var(--ink-secondary);
      font-size: 0.95rem;
    }

    @media (max-width: 980px) {
      .story-grid,
      .milestones-grid,
      .pillars-grid {
        grid-template-columns: 1fr 1fr;
      }

      .story-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 680px) {
      .profile-grid,
      .milestones-grid,
      .pillars-grid {
        grid-template-columns: 1fr;
      }

      .profile-item {
        flex-direction: column;
        gap: 0.25rem;
      }

      .profile-value {
        text-align: left;
      }
    }
  `,
})
export class AboutPage implements OnInit {
  private readonly contentService = inject(SiteContentService);

  readonly brand = computed(() => this.contentService.content().brand);
  readonly ui = computed(() => this.contentService.content().ui);
  readonly home = computed(() => this.contentService.content().home);
  readonly about = computed(() => this.contentService.content().about);
  readonly navLabel = computed(
    () => this.contentService.content().navigation.items[1]?.label ?? 'About Us',
  );

  ngOnInit(): void {
    this.contentService.setPageMeta(this.about().metaTitle, this.about().metaDescription);
  }
}
