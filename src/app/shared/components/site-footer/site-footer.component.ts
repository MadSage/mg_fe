import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '@core';
import { BrandSealComponent } from '../brand-seal/brand-seal.component';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, BrandSealComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.css',
})
export class SiteFooterComponent {
  private readonly contentService = inject(SiteContentService);

  readonly brand = this.contentService.brand;
  readonly nav = this.contentService.navigation;
  readonly varieties = this.contentService.varieties;
  readonly ui = this.contentService.ui;
  readonly contact = this.contentService.contactDetails;
  readonly contactLabels = computed(() => this.contentService.content().contact.cardLabels);
  readonly footer = this.contentService.footer;
  readonly whatsappUrl = computed(() => this.contentService.buildWhatsappUrl());
}
