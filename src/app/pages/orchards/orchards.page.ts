import { ChangeDetectionStrategy, Component, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { OrchardPhoto } from '../../core/models/site-content.model';
import { SiteContentService } from '../../core/services/site-content.service';
import { PageBannerComponent } from '../../shared/components/page-banner/page-banner.component';

@Component({
  selector: 'app-orchards-page',
  imports: [PageBannerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-banner
      [eyebrow]="orchards().eyebrow"
      [heading]="orchards().heading"
      [lead]="orchards().lead"
      [currentLabel]="navLabel()"
    />

    <!-- Farm Photographs Gallery -->
    <section class="section">
      <div class="container">
        <div class="gallery-head">
          <div class="section-header">
            <span class="eyebrow">{{ brand().locationShort }}</span>
            <h2>{{ orchards().photosHeading }}</h2>
            <p>{{ orchards().photosSubheading }}</p>
          </div>

          <div class="filter-pills" role="group" aria-label="Filter orchard photographs">
            @for (cat of orchards().categories; track cat) {
              <button
                type="button"
                class="filter-btn"
                [class.active]="activeCategory() === cat"
                (click)="setCategory(cat)"
              >
                {{ cat }}
              </button>
            }
          </div>
        </div>

        <div class="photo-grid">
          @for (photo of filteredPhotos(); track photo.id) {
            <article class="photo-card card-surface">
              <button
                type="button"
                class="photo-trigger"
                (click)="openLightbox(photo)"
                [attr.aria-label]="ui().viewPhoto + ': ' + photo.title"
              >
                <img
                  [src]="photo.image"
                  [alt]="photo.imageAlt"
                  loading="lazy"
                  width="1152"
                  height="864"
                />
                <span class="cat-badge">{{ photo.category }}</span>
              </button>

              <div class="photo-meta">
                <span class="loc-note">{{ photo.locationNote }}</span>
                <h3>{{ photo.title }}</h3>
                <p>{{ photo.caption }}</p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Orchard Harvest Videos -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">{{ brand().name }}</span>
          <h2>{{ orchards().videosHeading }}</h2>
          <p>{{ orchards().videosSubheading }}</p>
        </div>

        <div class="videos-grid">
          @for (vid of orchards().videos; track vid.id) {
            <article class="video-card card-surface">
              <div class="video-wrap">
                <video
                  controls
                  playsinline
                  preload="metadata"
                  [poster]="vid.posterUrl"
                  [attr.aria-label]="vid.title"
                >
                  <source [src]="vid.videoUrl" type="video/mp4" />
                </video>
                <span class="duration-pill">{{ vid.duration }}</span>
              </div>

              <div class="video-body">
                <span class="vid-cat">{{ vid.category }}</span>
                <h3>{{ vid.title }}</h3>
                <p>{{ vid.description }}</p>

                <div class="vid-tags">
                  @for (tag of vid.highlights; track tag) {
                    <span class="pill-badge">{{ tag }}</span>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    @if (selectedPhoto(); as photo) {
      <div
        class="lightbox-backdrop"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="photo.title"
        (click)="closeLightbox()"
      >
        <div class="lightbox-dialog card-surface" (click)="$event.stopPropagation()">
          <button
            type="button"
            class="lightbox-close"
            [attr.aria-label]="ui().closeModal"
            (click)="closeLightbox()"
          >
            ✕
          </button>
          <img [src]="photo.image" [alt]="photo.imageAlt" />
          <div class="lightbox-caption">
            <span class="loc-note">{{ photo.category }} · {{ photo.locationNote }}</span>
            <h3>{{ photo.title }}</h3>
            <p>{{ photo.caption }}</p>
          </div>
        </div>
      </div>
    }
  `,
  styles: `
    .gallery-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1.25rem;
      margin-bottom: 2rem;
    }

    .gallery-head .section-header {
      margin-bottom: 0;
    }

    .photo-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1.25rem;
    }

    .photo-card {
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .photo-trigger {
      position: relative;
      padding: 0;
      border: 0;
      background: transparent;
      cursor: zoom-in;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      width: 100%;
    }

    .photo-trigger img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 380ms ease;
    }

    .photo-card:hover .photo-trigger img {
      transform: scale(1.05);
    }

    .cat-badge {
      position: absolute;
      top: 0.75rem;
      left: 0.75rem;
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-pill);
      background: rgba(255, 253, 247, 0.92);
      color: var(--forest-green);
      border: 1px solid var(--border-warm);
      font-size: 0.74rem;
      font-weight: 700;
    }

    .photo-meta {
      padding: 1.15rem;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .loc-note {
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--leaf-green);
    }

    .photo-meta h3 {
      font-size: 1.08rem;
    }

    .photo-meta p {
      font-size: 0.88rem;
      color: var(--ink-secondary);
    }

    .videos-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.35rem;
    }

    .video-card {
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .video-wrap {
      position: relative;
      aspect-ratio: 16 / 9;
      background: var(--cream);
    }

    .video-wrap video {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .duration-pill {
      position: absolute;
      top: 0.7rem;
      right: 0.7rem;
      padding: 0.22rem 0.58rem;
      border-radius: var(--radius-pill);
      background: rgba(255, 253, 247, 0.92);
      color: var(--forest-green);
      border: 1px solid var(--border-warm);
      font-size: 0.75rem;
      font-weight: 700;
      pointer-events: none;
    }

    .video-body {
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      flex: 1;
    }

    .vid-cat {
      font-size: 0.76rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--leaf-green);
    }

    .video-body h3 {
      font-size: 1.2rem;
    }

    .video-body p {
      font-size: 0.91rem;
      color: var(--ink-secondary);
    }

    .vid-tags {
      margin-top: auto;
      padding-top: 0.4rem;
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }

    .lightbox-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1200;
      background: rgba(23, 75, 43, 0.45);
      backdrop-filter: blur(6px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.25rem;
    }

    .lightbox-dialog {
      position: relative;
      max-width: 820px;
      width: 100%;
      overflow: hidden;
    }

    .lightbox-dialog img {
      width: 100%;
      max-height: 68vh;
      object-fit: cover;
    }

    .lightbox-close {
      position: absolute;
      top: 0.8rem;
      right: 0.8rem;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: 1px solid var(--border-warm);
      background: rgba(255, 253, 247, 0.94);
      color: var(--forest-green);
      font-weight: 700;
      cursor: pointer;
    }

    .lightbox-caption {
      padding: 1.2rem 1.4rem;
    }

    .lightbox-caption h3 {
      margin-top: 0.25rem;
      font-size: 1.35rem;
    }

    .lightbox-caption p {
      margin-top: 0.35rem;
      color: var(--ink-secondary);
    }

    @media (max-width: 1100px) {
      .photo-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .videos-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    @media (max-width: 640px) {
      .photo-grid,
      .videos-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class OrchardsPage implements OnInit {
  private readonly contentService = inject(SiteContentService);

  readonly brand = computed(() => this.contentService.content().brand);
  readonly ui = computed(() => this.contentService.content().ui);
  readonly orchards = computed(() => this.contentService.content().orchards);
  readonly navLabel = computed(
    () => this.contentService.content().navigation.items[3]?.label ?? 'Our Orchards',
  );

  readonly activeCategory = signal<string>('All');
  readonly selectedPhoto = signal<OrchardPhoto | null>(null);

  readonly filteredPhotos = computed(() => {
    const category = this.activeCategory();
    const list = this.orchards().photos;
    return category === 'All' ? list : list.filter((p) => p.category === category);
  });

  ngOnInit(): void {
    this.contentService.setPageMeta(this.orchards().metaTitle, this.orchards().metaDescription);
  }

  setCategory(category: string): void {
    this.activeCategory.set(category);
  }

  openLightbox(photo: OrchardPhoto): void {
    this.selectedPhoto.set(photo);
  }

  closeLightbox(): void {
    this.selectedPhoto.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selectedPhoto()) {
      this.closeLightbox();
    }
  }
}
