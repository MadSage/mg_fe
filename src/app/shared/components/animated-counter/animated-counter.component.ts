import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { formatInNumber } from '@core';

@Component({
  selector: 'app-animated-counter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './animated-counter.component.html',
  styleUrl: './animated-counter.component.css',
})
export class AnimatedCounterComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly hostRef = inject(ElementRef<HTMLElement>);

  readonly target = input.required<number>();
  readonly suffix = input<string>('');
  readonly durationMs = input<number>(1200);

  private readonly displayValue = signal<number>(0);
  readonly formattedValue = computed(() => formatInNumber(this.displayValue()));

  private observer: IntersectionObserver | null = null;
  private animationFrameId: number | null = null;
  private hasAnimated = false;

  ngOnInit(): void {
    // Render full target during SSR and in environments without IntersectionObserver
    if (!isPlatformBrowser(this.platformId)) {
      this.displayValue.set(this.target());
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      this.displayValue.set(this.target());
      return;
    }

    this.displayValue.set(this.target());

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !this.hasAnimated) {
          this.hasAnimated = true;
          this.runAnimation();
          this.observer?.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    this.observer.observe(this.hostRef.nativeElement);
  }

  private runAnimation(): void {
    const end = this.target();
    const duration = this.durationMs();
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.displayValue.set(Math.round(end * eased));
      if (progress < 1) {
        this.animationFrameId = requestAnimationFrame(step);
      } else {
        this.displayValue.set(end);
      }
    };

    this.animationFrameId = requestAnimationFrame(step);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }
}
