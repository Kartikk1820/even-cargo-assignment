import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  inject,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-stat-counter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span>{{ display() }}</span>`,
})
export class StatCounterComponent implements AfterViewInit, OnDestroy {
  @Input() end = 0;
  @Input() prefix = '';
  @Input() suffix = '';
  @Input() duration = 1600;
  @Input() decimals = 0;

  readonly display = signal('0');

  private readonly host = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;
  private frame?: number;
  private played = false;

  ngAfterViewInit(): void {
    this.display.set(this.format(0));

    if (typeof IntersectionObserver === 'undefined') {
      this.play();
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !this.played) {
          this.played = true;
          this.play();
          this.observer?.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    this.observer.observe(this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.frame) cancelAnimationFrame(this.frame);
  }

  private play(): void {
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / this.duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.display.set(this.format(this.end * eased));
      if (progress < 1) {
        this.frame = requestAnimationFrame(step);
      } else {
        this.display.set(this.format(this.end));
      }
    };
    this.frame = requestAnimationFrame(step);
  }

  private format(value: number): string {
    const fixed = value.toFixed(this.decimals);
    const [whole, frac] = fixed.split('.');
    const withCommas = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return `${this.prefix}${withCommas}${frac ? '.' + frac : ''}${this.suffix}`;
  }
}
