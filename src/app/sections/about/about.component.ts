import { Component, OnInit, AfterViewInit, inject, computed, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent implements AfterViewInit {
  translation = inject(TranslationService);
  private el = inject(ElementRef);
  isArabic = computed(() => this.translation.isArabic());

  highlights = [
    { icon: '🚀', label: 'Enterprise Projects', labelAr: 'مشاريع المؤسسات', value: '7+' },
    { icon: '🌍', label: 'Saudi Arabia Deployments', labelAr: 'نشر في السعودية', value: '3+' },
    { icon: '⚡', label: 'Years Experience', labelAr: 'سنوات خبرة', value: '2+' },
    { icon: '🛠', label: 'Tech Categories Mastered', labelAr: 'فئات تقنية', value: '8' }
  ];

  values = [
    { icon: '🎯', title: 'Clean Architecture', titleAr: 'بنية نظيفة', desc: 'Repository Pattern, Unit of Work, SOLID principles', descAr: 'نمط المستودع، وحدة العمل، مبادئ SOLID' },
    { icon: '🔒', title: 'Security First', titleAr: 'الأمان أولاً', desc: 'JWT, OAuth2, Role-Based Auth, XSS/CSRF protection', descAr: 'JWT، OAuth2، صلاحيات، حماية XSS/CSRF' },
    { icon: '📈', title: 'Performance Focused', titleAr: 'التركيز على الأداء', desc: 'Caching, async patterns, query optimization', descAr: 'التخزين المؤقت، الأنماط غير المتزامنة، تحسين الاستعلامات' },
    { icon: '🤝', title: 'Client-Centric', titleAr: 'التمحور حول العميل', desc: 'Clear communication, on-time delivery, Saudi market expertise', descAr: 'تواصل واضح، تسليم في الوقت، خبرة بالسوق السعودي' }
  ];

  ngAfterViewInit(): void {
    this.setupReveal();
  }

  private setupReveal(): void {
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
