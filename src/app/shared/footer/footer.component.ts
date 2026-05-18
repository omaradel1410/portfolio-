import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  translation = inject(TranslationService);
  isArabic = computed(() => this.translation.isArabic());
  currentYear = new Date().getFullYear();

  socialLinks = [
    { icon: 'github', url: 'https://github.com/omarhegazy', label: 'GitHub' },
    { icon: 'linkedin', url: 'https://linkedin.com/in/omarhegazy', label: 'LinkedIn' },
    { icon: 'email', url: 'mailto:omarhegazy1410@gmail.com', label: 'Email' }
  ];
}
