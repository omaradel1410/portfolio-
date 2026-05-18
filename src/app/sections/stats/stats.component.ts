import { Component, AfterViewInit, inject, computed, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../core/services/translation.service';
import { PortfolioDataService, Stat } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.scss'
})
export class StatsComponent implements AfterViewInit {
  translation = inject(TranslationService);
  dataService = inject(PortfolioDataService);
  private el = inject(ElementRef);
  isArabic = computed(() => this.translation.isArabic());

  stats: Stat[] = this.dataService.getStats();
  displayValues: number[] = [];
  private animated = false;

  ngAfterViewInit(): void {
    this.displayValues = this.stats.map(() => 0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            if (!this.animated) {
              this.animated = true;
              this.animateCounters();
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    const elements = this.el.nativeElement.querySelectorAll('.reveal');
    elements.forEach((el: Element) => observer.observe(el));
  }

  private animateCounters(): void {
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    this.stats.forEach((stat, index) => {
      let current = 0;
      const increment = stat.value / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.value) {
          this.displayValues[index] = stat.value;
          clearInterval(timer);
        } else {
          this.displayValues[index] = Math.floor(current);
        }
      }, stepTime);
    });
  }

  getColorVar(color: string): string {
    const map: Record<string, string> = {
      blue: 'var(--blue)',
      purple: 'var(--purple)',
      green: 'var(--green)',
      orange: 'var(--orange)'
    };
    return map[color] || 'var(--blue)';
  }

  getBgColor(color: string): string {
    const map: Record<string, string> = {
      blue: 'rgba(59, 130, 246, 0.08)',
      purple: 'rgba(124, 58, 237, 0.08)',
      green: 'rgba(16, 185, 129, 0.08)',
      orange: 'rgba(245, 158, 11, 0.08)'
    };
    return map[color] || 'rgba(59, 130, 246, 0.08)';
  }
}
