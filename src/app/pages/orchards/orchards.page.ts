import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { OrchardPhoto, SiteContentService } from '@core';
import { FilterPillsComponent, PageBannerComponent } from '@shared';
import { PhotoLightboxComponent } from './components/photo-lightbox/photo-lightbox.component';

@Component({
  selector: 'app-orchards-page',
  imports: [PageBannerComponent, FilterPillsComponent, PhotoLightboxComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './orchards.page.html',
  styleUrl: './orchards.page.css',
})
export class OrchardsPage implements OnInit {
  private readonly contentService = inject(SiteContentService);

  readonly brand = this.contentService.brand;
  readonly ui = this.contentService.ui;
  readonly orchards = computed(() => this.contentService.content().orchards);
  readonly navLabel = computed(() =>
    this.contentService.navLabel('/orchards', 'Our Orchards'),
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
}
