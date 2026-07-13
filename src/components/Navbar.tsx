'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';
import CreateModal from './CreateModal';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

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

        {/* Solutions Dropdown */}
        <div className={styles.navItemDropdown}>
          Solutions <span className={styles.chevron}>▼</span>
          <div className={styles.dropdownMenu}>
            <div className={styles.dropdownSection}>
              <h4 className={styles.dropdownHeading}>Industry</h4>
              <Link href="/industry/healthcare" className={styles.dropdownLink}>Healthcare</Link>
              <Link href="/industry/retail-consumer-goods" className={styles.dropdownLink}>Retail & Consumer Goods</Link>
              <Link href="/industry" className={styles.dropdownLink}>All Industries</Link>
            </div>
            <div className={styles.dropdownSection}>
              <h4 className={styles.dropdownHeading}>Features</h4>
              <Link href="#" className={styles.dropdownLink}>Background Remover</Link>
              <Link href="#" className={styles.dropdownLink}>AI Staging</Link>
              <Link href="#" className={styles.dropdownLink}>Virtual Models</Link>
              <Link href="#" className={styles.dropdownLink}>Upscaler & Enhancer</Link>
            </div>
          </div>
        </div>

        <Link href="/pricing" className={styles.navItem}>Pricing</Link>

        <Link href="/blog" className={styles.navItem}>Blog</Link>
        <Link href="/about" className={styles.navItem}>Contact us</Link>
        <Link href="#" className={styles.navItem}>Login</Link>
      </div>

      <button 
        onClick={() => setIsCreateOpen(true)} 
        className={`${styles.createButton} ${styles.desktopOnly}`}
        type="button"
      >
        <div className={styles.createIconWrapper}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="2" height="2" fill="white"/>
            <rect x="4" y="4" width="2" height="2" fill="white"/>
            <rect x="6" y="6" width="2" height="2" fill="white"/>
            <rect x="4" y="8" width="2" height="2" fill="white"/>
            <rect x="2" y="10" width="2" height="2" fill="white"/>
          </svg>
        </div>
        <span className={styles.createText}>CREATE</span>
      </button>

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

        {/* Mobile Solutions Group */}
        <div className={styles.mobileDropdownGroup}>
          <div className={styles.mobileDropdownHeading}>Solutions</div>
          <div className={styles.mobileDropdownSubgroup}>
            <div className={styles.mobileDropdownSubheading}>Industry</div>
            <Link href="/industry/healthcare" className={styles.mobileSubNavItem} onClick={() => setIsMenuOpen(false)}>Healthcare</Link>
            <Link href="/industry/retail-consumer-goods" className={styles.mobileSubNavItem} onClick={() => setIsMenuOpen(false)}>Retail & Consumer Goods</Link>
            <Link href="/industry" className={styles.mobileSubNavItem} onClick={() => setIsMenuOpen(false)}>All Industries</Link>

            <div className={styles.mobileDropdownSubheading} style={{ marginTop: '0.75rem' }}>Features</div>
            <Link href="#" className={styles.mobileSubNavItem} onClick={() => setIsMenuOpen(false)}>Background Remover</Link>
            <Link href="#" className={styles.mobileSubNavItem} onClick={() => setIsMenuOpen(false)}>AI Staging</Link>
            <Link href="#" className={styles.mobileSubNavItem} onClick={() => setIsMenuOpen(false)}>Virtual Models</Link>
            <Link href="#" className={styles.mobileSubNavItem} onClick={() => setIsMenuOpen(false)}>Upscaler & Enhancer</Link>
          </div>
        </div>

        <Link href="/pricing" className={styles.mobileNavItem} onClick={() => setIsMenuOpen(false)}>Pricing</Link>

        <Link href="/blog" className={styles.mobileNavItem} onClick={() => setIsMenuOpen(false)}>Blog</Link>
        <Link href="/about" className={styles.mobileNavItem} onClick={() => setIsMenuOpen(false)}>About us</Link>
        <Link href="#" className={styles.mobileNavItem} onClick={() => setIsMenuOpen(false)}>Login</Link>
        
        <div className={styles.mobileCreateWrapper}>
          <button 
            onClick={() => {
              setIsMenuOpen(false);
              setIsCreateOpen(true);
            }} 
            className={styles.createButton}
            type="button"
          >
            <div className={styles.createIconWrapper}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="2" height="2" fill="white"/>
                <rect x="4" y="4" width="2" height="2" fill="white"/>
                <rect x="6" y="6" width="2" height="2" fill="white"/>
                <rect x="4" y="8" width="2" height="2" fill="white"/>
                <rect x="2" y="10" width="2" height="2" fill="white"/>
              </svg>
            </div>
            <span className={styles.createText}>CREATE</span>
          </button>
        </div>

        <Link href="#" className={styles.mobileBuyNow} onClick={() => setIsMenuOpen(false)}>Buy now</Link>
      </div>

      <CreateModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
    </nav>
  );
}
