'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" stroke="none" fill="#f5f5f5" />
          <circle cx="9" cy="10" r="1.5" fill="#111" />
          <circle cx="15" cy="10" r="1.5" fill="#111" />
          <path d="M9 14s1.5 1.5 6 0" stroke="#111" fill="none" />
        </svg>
      </div>

      {/* Desktop Menu */}
      <div className={styles.navMenu}>
        <div className={styles.navItem}>
          Use cases <span className={styles.chevron}>▼</span>
        </div>
        <Link href="#" className={styles.navItem}>Affiliate</Link>
        <Link href="#" className={styles.navItem}>Blog</Link>
        <Link href="#" className={styles.navItem}>About us</Link>
        <Link href="#" className={styles.navItem}>Login</Link>
      </div>

      <Link href="#" className={`${styles.buyNow} ${styles.desktopOnly}`}>
        Buy now
      </Link>

      {/* Mobile Menu Toggle */}
      <button
        className={styles.mobileToggle}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
      >
        <div className={`${styles.hamburger} ${isMenuOpen ? styles.active : ''}`}>
          <span></span>
          <span></span>
        </div>
      </button>

      {/* Mobile Menu Dropdown */}
      <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.show : ''}`}>
        <Link href="#" className={styles.mobileNavItem} onClick={() => setIsMenuOpen(false)}>Use cases</Link>
        <Link href="#" className={styles.mobileNavItem} onClick={() => setIsMenuOpen(false)}>Affiliate</Link>
        <Link href="#" className={styles.mobileNavItem} onClick={() => setIsMenuOpen(false)}>Blog</Link>
        <Link href="#" className={styles.mobileNavItem} onClick={() => setIsMenuOpen(false)}>About us</Link>
        <Link href="#" className={styles.mobileNavItem} onClick={() => setIsMenuOpen(false)}>Login</Link>
        <Link href="#" className={styles.mobileBuyNow} onClick={() => setIsMenuOpen(false)}>Buy now</Link>
      </div>
    </nav>
  );
}
