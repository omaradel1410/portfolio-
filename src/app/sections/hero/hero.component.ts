import { Component, OnInit, OnDestroy, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit, OnDestroy {
  translation = inject(TranslationService);
  isArabic = computed(() => this.translation.isArabic());

  titlesEn = [
    'Full-Stack Developer',
    'ASP.NET Core Specialist',
    'Angular Architect',
    'Enterprise Software Engineer'
  ];

  titlesAr = [
    'مطور متكامل',
    'متخصص ASP.NET Core',
    'مهندس Angular',
    'مهندس برمجيات المؤسسات'
  ];

  currentTitleIndex = 0;
  displayedTitle = '';
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private typewriterInterval: ReturnType<typeof setInterval> | null = null;
  isTyping = false;

  ngOnInit(): void {
    this.startTypewriter();
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.typewriterInterval) clearInterval(this.typewriterInterval);
  }

  get currentTitles(): string[] {
    return this.isArabic() ? this.titlesAr : this.titlesEn;
  }

  get currentTitle(): string {
    return this.currentTitles[this.currentTitleIndex];
  }

  startTypewriter(): void {
    this.typeTitle(0);
  }

  typeTitle(index: number): void {
    const titles = this.isArabic() ? this.titlesAr : this.titlesEn;
    const title = titles[index % titles.length];
    this.displayedTitle = '';
    this.isTyping = true;
    let charIndex = 0;

    if (this.typewriterInterval) clearInterval(this.typewriterInterval);

    this.typewriterInterval = setInterval(() => {
      if (charIndex < title.length) {
        this.displayedTitle += title[charIndex];
        charIndex++;
      } else {
        if (this.typewriterInterval) clearInterval(this.typewriterInterval);
        this.isTyping = false;
        this.currentTitleIndex = index % titles.length;

        if (this.intervalId) clearInterval(this.intervalId);
        this.intervalId = setTimeout(() => {
          this.typeTitle(index + 1);
        }, 2500) as unknown as ReturnType<typeof setInterval>;
      }
    }, 80);
  }

  scrollTo(sectionId: string): void {
    const el = document.querySelector(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
