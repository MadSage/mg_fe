import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '../../../core/services/site-content.service';
import { BrandSealComponent } from '../brand-seal/brand-seal.component';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, BrandSealComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <div class="seal-row">
            <app-brand-seal variant="crest" [size]="108" />
            <div>
              <h3>{{ brand().name }}</h3>
              <p class="footer-tagline">{{ brand().tagline }}</p>
              <p class="footer-sub">{{ brand().subTagline }}</p>
            </div>
          </div>
          <p class="footer-summary">{{ footer().summary }}</p>
        </div>

        <div class="footer-col">
          <h4>{{ footer().quickLinksTitle }}</h4>
          <ul>
            @for (item of nav().items; track item.path) {
              <li>
                <a [routerLink]="item.path">{{ item.label }}</a>
              </li>
            }
          </ul>
        </div>

        <div class="footer-col">
          <h4>{{ footer().varietiesTitle }}</h4>
          <ul>
            @for (item of varieties(); track item.id) {
              <li>
                <a routerLink="/mangoes" [queryParams]="{ variety: item.id }">
                  <span>{{ item.name }}</span>
                  <span class="variety-rate">{{ item.currency }}{{ item.pricePerKg }}{{ ui().perKg }}</span>
                </a>
              </li>
            }
          </ul>
        </div>

        <div class="footer-col">
          <h4>{{ footer().contactTitle }}</h4>
          <dl class="contact-list">
            <div>
              <dt>{{ contactLabels().phone }}</dt>
              <dd><a [href]="contact().phoneHref">{{ contact().phone }}</a></dd>
            </div>
            <div>
              <dt>{{ contactLabels().whatsapp }}</dt>
              <dd>
                <a [href]="whatsappUrl()" target="_blank" rel="noopener noreferrer">
                  {{ contact().whatsapp }}
                </a>
              </dd>
            </div>
            <div>
              <dt>{{ contactLabels().email }}</dt>
              <dd><a [href]="'mailto:' + contact().email">{{ contact().email }}</a></dd>
            </div>
            <div>
              <dt>{{ contactLabels().instagram }}</dt>
              <dd>{{ contact().instagram }}</dd>
            </div>
            <div>
              <dt>{{ contactLabels().address }}</dt>
              <dd>{{ contact().address }}</dd>
            </div>
            <div>
              <dt>{{ contactLabels().workingHours }}</dt>
              <dd>{{ contact().workingHours }}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="container bottom-inner">
          <p>{{ footer().copyright }}</p>
          <p class="demo-disclaimer">{{ footer().demoNotice }}</p>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .site-footer {
      background: linear-gradient(180deg, var(--cream) 0%, #f7ebd0 100%);
      color: var(--ink-secondary);
      border-top: 4px solid var(--mango-gold);
      padding-top: clamp(3rem, 5vw, 4.5rem);
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 1.4fr 0.8fr 1fr 1.1fr;
      gap: 2.2rem;
      padding-bottom: 3rem;
    }

    .seal-row {
      display: flex;
      align-items: center;
      gap: 1.1rem;
    }

    .footer-brand h3 {
      color: var(--forest-green);
      font-size: 1.35rem;
    }

    .footer-tagline {
      margin-top: 0.25rem;
      font-weight: 600;
      color: var(--forest-green);
      font-size: 0.96rem;
    }

    .footer-sub {
      font-size: 0.85rem;
      color: var(--ink-muted);
    }

    .footer-summary {
      margin-top: 1.1rem;
      font-size: 0.92rem;
      color: var(--ink-secondary);
      max-width: 38ch;
    }

    .footer-col h4 {
      color: var(--forest-green);
      font-size: 1.05rem;
      margin-bottom: 0.95rem;
    }

    .footer-col ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
    }

    .footer-col ul a {
      display: flex;
      justify-content: space-between;
      gap: 0.6rem;
      text-decoration: none;
      font-size: 0.92rem;
      color: var(--ink-secondary);
      transition: color var(--transition-base);
    }

    .footer-col ul a:hover {
      color: var(--forest-green);
    }

    .variety-rate {
      color: var(--leaf-green);
      font-weight: 700;
      white-space: nowrap;
    }

    .contact-list {
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
      font-size: 0.89rem;
    }

    .contact-list > div {
      display: grid;
      grid-template-columns: 98px 1fr;
      gap: 0.5rem;
    }

    .contact-list dt {
      color: var(--ink-muted);
      font-weight: 600;
    }

    .contact-list dd {
      margin: 0;
      color: var(--forest-green);
      font-weight: 600;
      word-break: break-word;
    }

    .contact-list a {
      text-decoration: none;
    }

    .contact-list a:hover {
      color: var(--leaf-green);
      text-decoration: underline;
    }

    .footer-bottom {
      border-top: 1px solid var(--border-warm);
      padding-block: 1.15rem;
      background-color: rgba(255, 253, 247, 0.72);
      font-size: 0.82rem;
    }

    .bottom-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
    }

    .demo-disclaimer {
      color: var(--forest-green);
      font-weight: 600;
    }

    @media (max-width: 980px) {
      .footer-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 600px) {
      .footer-grid {
        grid-template-columns: 1fr;
      }

      .seal-row {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `,
})
export class SiteFooterComponent {
  private readonly contentService = inject(SiteContentService);

  readonly brand = computed(() => this.contentService.content().brand);
  readonly nav = computed(() => this.contentService.content().navigation);
  readonly varieties = computed(() => this.contentService.content().varieties);
  readonly ui = computed(() => this.contentService.content().ui);
  readonly contact = computed(() => this.contentService.content().contactDetails);
  readonly contactLabels = computed(() => this.contentService.content().contact.cardLabels);
  readonly footer = computed(() => this.contentService.content().footer);
  readonly whatsappUrl = computed(() => this.contentService.buildWhatsappUrl());
}
