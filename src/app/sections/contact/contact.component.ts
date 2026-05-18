import { Component, AfterViewInit, inject, computed, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TranslationService } from '../../core/services/translation.service';

// Declare emailjs from the CDN script loaded in index.html
declare const emailjs: {
  send: (
    serviceId: string,
    templateId: string,
    params: Record<string, string>
  ) => Promise<{ status: number; text: string }>;
};

// ─── EmailJS Configuration ────────────────────────────────────────────────────
// 1. Go to https://www.emailjs.com and sign up for free
// 2. Add an Email Service (Gmail) → copy the Service ID below
// 3. Create an Email Template with these variables:
//      {{from_name}}  {{from_email}}  {{subject}}  {{message}}
//    → copy the Template ID below
// 4. Your Public Key is already set in index.html — replace 'YOUR_PUBLIC_KEY' there
const EMAILJS_SERVICE_ID  = 'service_q80ttyr';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_7skrwwa';  // e.g. 'template_xyz789'
// ─────────────────────────────────────────────────────────────────────────────

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent implements AfterViewInit {
  translation = inject(TranslationService);
  fb = inject(FormBuilder);
  private el = inject(ElementRef);
  isArabic = computed(() => this.translation.isArabic());

  contactForm: FormGroup = this.fb.group({
    name:    ['', [Validators.required, Validators.minLength(2)]],
    email:   ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(5)]],
    message: ['', [Validators.required, Validators.minLength(20)]]
  });

  submitted = false;
  success   = false;
  error     = false;
  loading   = false;

  contactLinks = [
    {
      icon: 'email',
      label: 'Email',
      labelAr: 'البريد الإلكتروني',
      value: 'omarhegazy1410@gmail.com',
      href: 'mailto:omarhegazy1410@gmail.com',
      color: 'blue'
    },
    {
      icon: 'github',
      label: 'GitHub',
      labelAr: 'GitHub',
      value: 'github.com/omaradel1410',
      href: 'https://github.com/omaradel1410',
      color: 'purple'
    },
    {
      icon: 'linkedin',
      label: 'LinkedIn',
      labelAr: 'LinkedIn',
      value: 'linkedin.com/in/omar-adel-27541a1a7',
      href: 'https://www.linkedin.com/in/omar-adel-27541a1a7/',
      color: 'cyan'
    },
    {
      icon: 'location',
      label: 'Location',
      labelAr: 'الموقع',
      value: 'Cairo, Egypt — Available Remotely',
      href: '#',
      color: 'green'
    }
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

  isInvalid(field: string): boolean {
    const control = this.contactForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched || this.submitted));
  }

  onSubmit(): void {
    this.submitted = true;
    this.error = false;

    if (this.contactForm.invalid) return;

    this.loading = true;

    const { name, email, subject, message } = this.contactForm.value;

    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name:  name,
        from_email: email,
        subject:    subject,
        message:    message,
        reply_to:   email
      })
      .then(() => {
        this.loading  = false;
        this.success  = true;
        this.submitted = false;
        this.contactForm.reset();

        setTimeout(() => { this.success = false; }, 6000);
      })
      .catch(() => {
        this.loading = false;
        this.error   = true;

        setTimeout(() => { this.error = false; }, 6000);
      });
  }

  getColorVar(color: string): string {
    const map: Record<string, string> = {
      blue:   'var(--blue)',
      purple: 'var(--purple)',
      green:  'var(--green)',
      cyan:   'var(--cyan)'
    };
    return map[color] || 'var(--blue)';
  }

  getBgColor(color: string): string {
    const map: Record<string, string> = {
      blue:   'rgba(59, 130, 246, 0.08)',
      purple: 'rgba(124, 58, 237, 0.08)',
      green:  'rgba(16, 185, 129, 0.08)',
      cyan:   'rgba(6, 182, 212, 0.08)'
    };
    return map[color] || 'rgba(59, 130, 246, 0.08)';
  }
}
