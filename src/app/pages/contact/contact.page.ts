import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { SiteContentService } from '@core';
import { PageBannerComponent } from '@shared';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { RegionalCorridorMapComponent } from './components/regional-corridor-map/regional-corridor-map.component';

@Component({
  selector: 'app-contact-page',
  imports: [PageBannerComponent, ContactFormComponent, RegionalCorridorMapComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.page.html',
  styleUrl: './contact.page.css',
})
export class ContactPage implements OnInit {
  private readonly contentService = inject(SiteContentService);

  readonly brand = this.contentService.brand;
  readonly details = this.contentService.contactDetails;
  readonly contactPage = computed(() => this.contentService.content().contact);
  readonly labels = computed(() => this.contactPage().cardLabels);
  readonly navLabel = computed(() =>
    this.contentService.navLabel('/contact', 'Contact Us'),
  );
  readonly whatsappUrl = computed(() => this.contentService.buildWhatsappUrl());

  ngOnInit(): void {
    this.contentService.setPageMeta(
      this.contactPage().metaTitle,
      this.contactPage().metaDescription,
    );
  }
}
