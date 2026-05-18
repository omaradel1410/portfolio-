import { Component, AfterViewInit, inject, computed, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../core/services/translation.service';
import { PortfolioDataService, Education } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss'
})
export class EducationComponent implements AfterViewInit {
  translation = inject(TranslationService);
  dataService = inject(PortfolioDataService);
  private el = inject(ElementRef);
  isArabic = computed(() => this.translation.isArabic());

  education: Education[] = this.dataService.getEducation();

  coursesEn = [
    'Data Structures & Algorithms',
    'Database Management Systems',
    'Software Engineering',
    'Operating Systems',
    'Computer Networks',
    'Object-Oriented Programming',
    'Web Technologies',
    'Software Architecture',
    'ASP.NET Core Web API',
    'Entity Framework Core',
    'Angular 17/18',
    'Clean Architecture'
  ];

  coursesAr = [
    'هياكل البيانات والخوارزميات',
    'إدارة قواعد البيانات',
    'هندسة البرمجيات',
    'أنظمة التشغيل',
    'شبكات الحاسب',
    'البرمجة كائنية التوجه',
    'تقنيات الويب',
    'معمارية البرمجيات',
    'ASP.NET Core Web API',
    'Entity Framework Core',
    'Angular 17/18',
    'البنية النظيفة'
  ];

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
}
