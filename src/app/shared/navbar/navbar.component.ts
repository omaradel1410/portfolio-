import { Component, OnInit, HostListener, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../core/services/translation.service';

interface NavLink {
  href: string;
  label: string;
  labelAr: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  translation = inject(TranslationService);
  isScrolled = false;
  mobileMenuOpen = false;

  navLinks: NavLink[] = [
    { href: '#about', label: 'About', labelAr: 'من أنا' },
    { href: '#skills', label: 'Skills', labelAr: 'المهارات' },
    { href: '#projects', label: 'Projects', labelAr: 'المشاريع' },
    { href: '#experience', label: 'Experience', labelAr: 'الخبرة' },
    { href: '#education', label: 'Education', labelAr: 'التعليم' },
    { href: '#contact', label: 'Contact', labelAr: 'تواصل' }
  ];

  isArabic = computed(() => this.translation.isArabic());

  ngOnInit(): void {}

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  toggleLang(): void {
    this.translation.toggle();
  }

  scrollTo(href: string): void {
    this.closeMobileMenu();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
