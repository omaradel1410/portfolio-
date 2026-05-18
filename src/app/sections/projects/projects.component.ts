import { Component, AfterViewInit, inject, computed, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../core/services/translation.service';
import { PortfolioDataService, Project } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements AfterViewInit {
  translation = inject(TranslationService);
  dataService = inject(PortfolioDataService);
  private el = inject(ElementRef);
  isArabic = computed(() => this.translation.isArabic());

  projects: Project[] = this.dataService.getProjects();
  selectedProject: Project | null = null;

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

  openProject(project: Project): void {
    this.selectedProject = project;
    document.body.style.overflow = 'hidden';
  }

  closeModal(): void {
    this.selectedProject = null;
    document.body.style.overflow = '';
  }

  getColorVar(color: string): string {
    const map: Record<string, string> = {
      blue: 'var(--blue)',
      purple: 'var(--purple)',
      green: 'var(--green)',
      orange: 'var(--orange)',
      pink: 'var(--pink)',
      cyan: 'var(--cyan)',
      yellow: 'var(--yellow)'
    };
    return map[color] || 'var(--blue)';
  }

  getBgColor(color: string): string {
    const map: Record<string, string> = {
      blue: 'rgba(59, 130, 246, 0.1)',
      purple: 'rgba(124, 58, 237, 0.1)',
      green: 'rgba(16, 185, 129, 0.1)',
      orange: 'rgba(245, 158, 11, 0.1)',
      pink: 'rgba(236, 72, 153, 0.1)',
      cyan: 'rgba(6, 182, 212, 0.1)',
      yellow: 'rgba(234, 179, 8, 0.1)'
    };
    return map[color] || 'rgba(59, 130, 246, 0.1)';
  }
}
