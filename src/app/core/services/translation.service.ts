import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private _lang = signal<'en' | 'ar'>('en');

  readonly lang = computed(() => this._lang());
  readonly isArabic = computed(() => this._lang() === 'ar');

  toggle(): void {
    const next = this._lang() === 'en' ? 'ar' : 'en';
    this._lang.set(next);
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = next;
  }

  t(enText: string, arText: string): string {
    return this.isArabic() ? arText : enText;
  }

  getLang(): 'en' | 'ar' {
    return this._lang();
  }
}
