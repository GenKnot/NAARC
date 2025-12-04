"use client";

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' }
];

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const currentLanguage = languages.find(lang => lang.code === locale) || languages[0];

  const handleLanguageChange = (newLocale: string) => {
    if (newLocale === locale) return;

    startTransition(() => {
      // Remove current locale from pathname if it exists
      const pathnameWithoutLocale = pathname.replace(`/${locale}`, '') || '/';
      
      // Add new locale to pathname
      const newPathname = newLocale === 'en' 
        ? pathnameWithoutLocale 
        : `/${newLocale}${pathnameWithoutLocale}`;
      
      router.push(newPathname);
    });
  };

  return (
    <li className="nav-item dropdown language-select">
      <a
        role="button"
        aria-haspopup="true"
        aria-expanded="false"
        data-bs-toggle="dropdown"
        className="nav-link dropdown-item dropdown-toggle"
        style={{ opacity: isPending ? 0.6 : 1 }}
      >
        <span className="me-1">{currentLanguage.flag}</span>
        {currentLanguage.code.toUpperCase()}
      </a>

      <ul className="dropdown-menu">
        {languages.map((lang) => (
          <li className="nav-item" key={lang.code}>
            <button 
              className={`dropdown-item ${locale === lang.code ? 'active' : ''}`}
              onClick={() => handleLanguageChange(lang.code)}
              disabled={isPending}
            >
              <span className="me-2">{lang.flag}</span>
              {lang.name}
            </button>
          </li>
        ))}
      </ul>
    </li>
  );
}
