import { Component, AfterViewInit, inject, computed, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../core/services/translation.service';
import { PortfolioDataService, SkillCategory } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent implements AfterViewInit {
  translation = inject(TranslationService);
  dataService = inject(PortfolioDataService);
  private el = inject(ElementRef);
  isArabic = computed(() => this.translation.isArabic());

  skills: SkillCategory[] = this.dataService.getSkills();

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = this.el.nativeElement.querySelectorAll('.reveal');
    elements.forEach((el: Element) => observer.observe(el));
  }

  getColorVar(color: string): string {
    const map: Record<string, string> = {
      blue: 'var(--blue)',
      purple: 'var(--purple)',
      green: 'var(--green)',
      orange: 'var(--orange)',
      pink: 'var(--pink)',
      cyan: 'var(--cyan)',
      yellow: 'var(--yellow)',
      slate: 'var(--slate)'
    };
    return map[color] || 'var(--blue)';
  }

  getBgColorVar(color: string): string {
    const map: Record<string, string> = {
      blue: 'rgba(59, 130, 246, 0.08)',
      purple: 'rgba(124, 58, 237, 0.08)',
      green: 'rgba(16, 185, 129, 0.08)',
      orange: 'rgba(245, 158, 11, 0.08)',
      pink: 'rgba(236, 72, 153, 0.08)',
      cyan: 'rgba(6, 182, 212, 0.08)',
      yellow: 'rgba(234, 179, 8, 0.08)',
      slate: 'rgba(100, 116, 139, 0.08)'
    };
    return map[color] || 'rgba(59, 130, 246, 0.08)';
  }
}
