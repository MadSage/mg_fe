import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '@core';
import { BrandSealComponent } from '../brand-seal/brand-seal.component';
import { NavBarComponent } from '../nav-bar/nav-bar.component';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, BrandSealComponent, NavBarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.css',
})
export class SiteHeaderComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly contentService = inject(SiteContentService);

  readonly nav = this.contentService.navigation;
  readonly ui = this.contentService.ui;
  readonly whatsappUrl = computed(() => this.contentService.buildWhatsappUrl());

  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);

  private readonly onWindowScroll = (): void => {
    this.syncScrollState();
  };

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.syncScrollState();
    window.addEventListener('scroll', this.onWindowScroll, { passive: true });
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('scroll', this.onWindowScroll);
    }
  }

  syncScrollState(): void {
    if (typeof window !== 'undefined') {
      this.scrolled.set(window.scrollY > 12);
    }
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) {
      this.closeMenu();
    }
  }
}
