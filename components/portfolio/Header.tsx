'use client';

import { AnimatePresence, m, useReducedMotion, useScroll } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { AppIcon } from '@/components/portfolio/AppIcon';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { mainNavigation } from '@/constants/data/navigation.constants';
import { siteConfig } from '@/constants/site';
import { portfolio } from '@/content/site';

export const Header = () => {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      setScrolled(window.scrollY > 48);
      if (pathname !== '/') return;
      let current = '';
      for (const item of mainNavigation) {
        const element = document.getElementById(item.href.split('#')[1]);
        if (element && element.getBoundingClientRect().top <= 160) current = item.href;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = '/#contact';
      setActive(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        buttonRef.current?.focus();
      }
    };
    const clickOutside = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node) && !buttonRef.current?.contains(event.target as Node))
        setMenuOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', clickOutside);
    window.addEventListener('resize', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', clickOutside);
      window.removeEventListener('resize', closeOnDesktop);
    };
  }, [menuOpen]);

  const links = mainNavigation.map((item) => {
    const selected =
      (pathname === '/' && active === item.href) || (pathname?.startsWith('/work/') && item.href === '/#work');
    return (
      <a
        key={item.href}
        href={pathname === '/' ? item.href.replace('/', '') : item.href}
        aria-current={selected ? 'location' : undefined}
        onClick={() => setMenuOpen(false)}
      >
        {item.label}
        <m.span
          aria-hidden="true"
          className="nav-active-line"
          initial={false}
          animate={{ scaleX: selected ? 1 : 0, opacity: selected ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.22 }}
        />
      </a>
    );
  });

  return (
    <header className={`pitch-header ${scrolled ? 'header-scrolled' : ''}`}>
      {!reduced ? <m.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" /> : null}
      <m.div
        className="pitch-container pitch-header-inner"
        initial={false}
        animate={{ scale: scrolled && !reduced ? 0.985 : 1 }}
        transition={{ duration: reduced ? 0 : 0.22 }}
      >
        <Link
          className="pitch-brand"
          href="/"
          prefetch={false}
          aria-label={`${portfolio.navigation.mark}. ${siteConfig.name}, home`}
        >
          <span className="pitch-brand-mark" aria-hidden="true">
            {portfolio.navigation.mark}
            <span>.</span>
          </span>
          <span>{siteConfig.name}</span>
        </Link>
        <nav className="pitch-desktop-nav" aria-label={portfolio.navigation.label}>
          {links}
        </nav>
        <div className="pitch-header-actions">
          <ThemeToggle />
          <a className="pitch-button pitch-header-resume" href="/resume.pdf" download>
            {portfolio.navigation.resume}
            <AppIcon name="arrow-down" />
          </a>
          <button
            ref={buttonRef}
            className="pitch-menu-button"
            type="button"
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? portfolio.navigation.close : portfolio.navigation.open}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <AppIcon name={menuOpen ? 'x' : 'apps'} />
          </button>
        </div>
      </m.div>
      <AnimatePresence initial={false}>
        {menuOpen ? (
          <m.nav
            ref={menuRef}
            id="mobile-navigation"
            className="pitch-mobile-nav pitch-container"
            aria-label={portfolio.navigation.mobile}
            initial={reduced ? false : { opacity: 0, y: -14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: reduced ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
            onBlur={(event) => {
              if (
                !event.currentTarget.contains(event.relatedTarget) &&
                !buttonRef.current?.contains(event.relatedTarget)
              )
                setMenuOpen(false);
            }}
          >
            {links}
          </m.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
};
