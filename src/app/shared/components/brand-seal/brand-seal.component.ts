import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { SiteContentService } from '../../../core/services/site-content.service';

@Component({
  selector: 'app-brand-seal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (variant() === 'crest') {
      <div class="seal-crest" [style.--seal-size.px]="size()">
        <svg
          [attr.width]="size()"
          [attr.height]="size()"
          viewBox="0 0 220 220"
          role="img"
          [attr.aria-label]="brand().name + ' — ' + brand().sealMotto"
        >
          <defs>
            <path id="sealTopArc" d="M 30,110 A 80,80 0 1,1 190,110" />
            <path id="sealBottomArc" d="M 192,114 A 82,82 0 0,1 28,114" />
          </defs>
          <circle cx="110" cy="110" r="104" fill="#FFFDF7" stroke="#6D963F" stroke-width="3" />
          <circle
            cx="110"
            cy="110"
            r="96"
            fill="none"
            stroke="#174B2B"
            stroke-width="1"
            stroke-dasharray="3 4"
            opacity="0.35"
          />
          <circle cx="110" cy="110" r="64" fill="#FFF5DF" stroke="#F4C542" stroke-width="2.5" />

          <!-- Sun Rays & Horizon -->
          <path d="M56 122 Q110 108 164 122 L164 142 Q110 165 56 142 Z" fill="#6D963F" opacity="0.24" />
          <path d="M74 114 A36 36 0 0 1 146 114 Z" fill="#F4C542" opacity="0.4" />
          <line x1="110" y1="54" x2="110" y2="66" stroke="#E5AD1E" stroke-width="2.5" stroke-linecap="round" />
          <line x1="78" y1="68" x2="86" y2="76" stroke="#E5AD1E" stroke-width="2.5" stroke-linecap="round" />
          <line x1="142" y1="68" x2="134" y2="76" stroke="#E5AD1E" stroke-width="2.5" stroke-linecap="round" />

          <!-- Signature Mango Silhouette & Leaf -->
          <path
            d="M112 72 C133 72 145 89 140 112 C136 132 117 148 102 146 C89 145 81 131 83 112 C86 89 96 72 112 72 Z"
            fill="#F4C542"
            stroke="#174B2B"
            stroke-width="2.2"
          />
          <path
            d="M95 104 C93 117 97 129 106 136"
            fill="none"
            stroke="#FFFDF7"
            stroke-width="3"
            stroke-linecap="round"
            opacity="0.85"
          />
          <path
            d="M111 71 C119 57 136 53 145 60 C137 70 123 75 111 71 Z"
            fill="#6D963F"
            stroke="#174B2B"
            stroke-width="1.8"
          />
          <path
            d="M108 71 C98 61 86 60 80 67 C88 74 99 76 108 71 Z"
            fill="#24663D"
          />

          <text
            fill="#174B2B"
            font-family="Fraunces, Georgia, serif"
            font-size="14"
            font-weight="700"
            letter-spacing="2.5"
          >
            <textPath href="#sealTopArc" startOffset="50%" text-anchor="middle">
              {{ brand().shortTitle }} · {{ brand().shortSubtitle }}
            </textPath>
          </text>
          <text
            fill="#5B8431"
            font-family="Plus Jakarta Sans, sans-serif"
            font-size="8.4"
            font-weight="700"
            letter-spacing="1.4"
          >
            <textPath href="#sealBottomArc" startOffset="50%" text-anchor="middle">
              {{ brand().sealMotto }}
            </textPath>
          </text>
        </svg>
      </div>
    } @else {
      <span class="brand-lockup">
        <svg
          [attr.width]="size()"
          [attr.height]="size()"
          viewBox="0 0 64 64"
          aria-hidden="true"
          class="lockup-icon"
        >
          <circle cx="32" cy="32" r="30" fill="#FFF5DF" stroke="#6D963F" stroke-width="2" />
          <circle
            cx="32"
            cy="32"
            r="26"
            fill="none"
            stroke="#F4C542"
            stroke-width="1.4"
            stroke-dasharray="2.5 2.5"
          />
          <path d="M16 37a16 16 0 0 1 32 0" fill="#F4C542" opacity="0.35" />
          <path d="M33 17c9 0 15 7 14 16-1 9-8 16-15 16-5 0-9-3-10-8-2-10 2-24 11-24Z" fill="#F4C542" stroke="#174B2B" stroke-width="1.5" />
          <path d="M32 16c4-5 10-7 14-4-3 4-7 7-13 6Z" fill="#6D963F" />
          <path
            d="M24 30c-1 6 1 11 5 14"
            fill="none"
            stroke="#FFFDF7"
            stroke-width="2"
            stroke-linecap="round"
            opacity="0.85"
          />
        </svg>
        <span class="lockup-text">
          <span class="lockup-title" [class.light]="light()">{{ brand().shortTitle }}</span>
          <span class="lockup-sub" [class.light]="light()">{{ brand().shortSubtitle }}</span>
        </span>
      </span>
    }
  `,
  styles: `
    .seal-crest {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      filter: drop-shadow(0 16px 28px rgba(15, 53, 30, 0.25));
    }

    .brand-lockup {
      display: inline-flex;
      align-items: center;
      gap: 0.7rem;
      text-decoration: none;
    }

    .lockup-icon {
      flex-shrink: 0;
    }

    .lockup-text {
      display: flex;
      flex-direction: column;
      line-height: 1.05;
    }

    .lockup-title {
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 1.15rem;
      letter-spacing: 0.08em;
      color: var(--forest-green);
    }

    .lockup-sub {
      font-size: 0.65rem;
      font-weight: 700;
      letter-spacing: 0.19em;
      color: var(--leaf-green);
      margin-top: 0.15rem;
    }

    .lockup-title.light {
      color: var(--cream);
    }

    .lockup-sub.light {
      color: var(--mango-gold);
    }
  `,
})
export class BrandSealComponent {
  private readonly contentService = inject(SiteContentService);
  readonly brand = computed(() => this.contentService.content().brand);

  readonly variant = input<'lockup' | 'crest'>('lockup');
  readonly size = input<number>(44);
  readonly light = input<boolean>(false);
}
