'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useMobileMenu } from './MobileMenuProvider';
import { ANDROID_APK_URL, BRAND_LOGO_MARK, SITE_SHORT_NAME, SOCIAL_LABELS, SOCIAL_LINKS } from '@/lib/siteConfig';

function MenuButton({ onClick, isOpen }: { onClick: () => void; isOpen?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative z-[60] flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
      style={{ color: 'var(--chrome-fg)' }}
      aria-label={isOpen ? 'Isara ang menu' : 'Buksan ang menu'}
      aria-expanded={!!isOpen}
      aria-controls="mobile-nav-panel"
    >
      {isOpen ? (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      )}
    </button>
  );
}

export default function MobileNavigation() {
  const { isOpen, setIsOpen } = useMobileMenu();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  const navSections = [
    {
      title: 'MGA DOWNLOAD',
      items: [
        { href: '/', label: 'Home' },
        { href: '/i-download-ang-delta-executor', label: 'I-download ang Android APK' },
        { href: '/delta-executor-para-sa-ios', label: 'Gabay sa iOS' },
        { href: '/delta-executor-para-sa-pc', label: 'Gabay sa PC' },
        { href: '/delta-executor-para-sa-mac', label: 'Gabay sa Mac' },
        { href: '/delta-executor-sa-discord', label: 'Discord' },
        { href: '/paghahambing-ng-delta-executor', label: 'Paghahambing' },
      ],
    },
    {
      title: 'MGA GABAY AT IBA PA',
      items: [
        { href: '/paano-gamitin-ang-delta-executor', label: 'Paano Gamitin' },
        { href: '/robux-sa-php', label: 'Robux to USD Converter' },
        { href: '/ayos-ng-problema-sa-delta-executor', label: 'Pag-troubleshoot' },
        { href: '/delta-executor-para-sa-vng', label: 'VNG (Vietnam)' },
        { href: '/gabay', label: 'Gabay' },
        { href: '/gabay/ano-ang-delta-executor', label: 'Ano ang Delta?' },
        { href: '/gabay/paano-kumuha-ng-delta-executor-key', label: 'Gabay sa Key System' },
        { href: '/gabay/ligtas-ba-ang-delta-executor', label: 'Ligtas ba?' },
        { href: '/gabay/hindi-gumagana-ang-delta-executor-key', label: 'Hindi Gumagana ang Key' },
        { href: '/tungkol-sa-amin', label: 'Tungkol sa Amin' },
        { href: '/makipag-ugnayan', label: 'Makipag-ugnayan' },
        { href: '/patakaran-sa-privacy', label: 'Patakaran sa Privacy' },
        { href: '/paunawa', label: 'Disclaimer' },
      ],
    },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname, setIsOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const panel =
    mounted &&
    createPortal(
      <div
        id="mobile-nav-panel"
        className={`fixed inset-0 z-50 lg:hidden ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!isOpen}
      >
        <button
          type="button"
          className={`absolute inset-0 bg-black/40 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0'}`}
          aria-label="Isara ang menu"
          onClick={() => setIsOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-[min(100%,22rem)] flex-col border-l shadow-2xl transition-transform duration-300 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{
            backgroundColor: 'var(--chrome-menu-bg)',
            borderColor: 'var(--chrome-border)',
            color: 'var(--chrome-fg)',
          }}
        >
          <div
            className="flex items-center justify-between border-b px-4 py-4"
            style={{ borderColor: 'var(--chrome-border)' }}
          >
            <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
              <Image src={BRAND_LOGO_MARK} alt="" width={32} height={32} className="rounded-lg" />
              <span className="font-display text-sm font-bold" style={{ color: 'var(--chrome-fg)' }}>
                {SITE_SHORT_NAME}
              </span>
            </Link>
            <MenuButton onClick={() => setIsOpen(false)} isOpen />
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-5">
            {navSections.map((section) => (
              <div key={section.title} className="mb-6">
                <p
                  className="mb-2 text-xs font-bold tracking-wider"
                  style={{ color: 'var(--chrome-fg-muted)' }}
                >
                  {section.title}
                </p>
                <ul className="space-y-1">
                  {section.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="block rounded-lg px-3 py-2.5 text-sm font-semibold transition"
                        style={
                          isActive(item.href)
                            ? {
                                backgroundColor: 'var(--chrome-menu-active)',
                                color: 'var(--chrome-fg)',
                              }
                            : {
                                color: 'var(--chrome-fg)',
                              }
                        }
                        onMouseEnter={(e) => {
                          if (!isActive(item.href)) {
                            e.currentTarget.style.backgroundColor = 'var(--chrome-hover)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive(item.href)) {
                            e.currentTarget.style.backgroundColor = 'transparent';
                          }
                        }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="mb-6">
              <p
                className="mb-2 text-xs font-bold tracking-wider"
                style={{ color: 'var(--chrome-fg-muted)' }}
              >
                KOMUNIDAD
              </p>
              <ul className="flex flex-wrap gap-2">
                {(Object.keys(SOCIAL_LINKS) as Array<keyof typeof SOCIAL_LINKS>).map((key) => (
                  <li key={key}>
                    {key === 'discord' ? (
                      <Link
                        href="/delta-executor-sa-discord"
                        onClick={() => setIsOpen(false)}
                        className="inline-block rounded-lg border px-3 py-1.5 text-xs font-semibold"
                        style={{
                          borderColor: 'var(--chrome-border)',
                          color: 'var(--chrome-fg)',
                          backgroundColor: 'var(--chrome-menu-inset)',
                        }}
                      >
                        {SOCIAL_LABELS[key]}
                      </Link>
                    ) : (
                      <a
                        href={SOCIAL_LINKS[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block rounded-lg border px-3 py-1.5 text-xs font-semibold"
                        style={{
                          borderColor: 'var(--chrome-border)',
                          color: 'var(--chrome-fg)',
                          backgroundColor: 'var(--chrome-menu-inset)',
                        }}
                      >
                        {SOCIAL_LABELS[key]}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={ANDROID_APK_URL}
              download
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="bfv-outline-btn inline-flex w-full items-center justify-center rounded-full px-4 py-3 text-sm font-semibold"
            >
              I-download ang APK
            </a>
          </div>
        </div>
      </div>,
      document.body,
    );

  return (
    <>
      <div className="lg:hidden">
        <MenuButton onClick={() => setIsOpen(true)} isOpen={isOpen} />
      </div>
      {panel}
    </>
  );
}
