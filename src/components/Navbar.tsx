'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogOut, LayoutDashboard, ChevronDown } from 'lucide-react';
import AuthModal from './AuthModal';
import { useAuth } from './AuthContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close user dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    router.push('/');
  };

  const openAuth = (view: 'login' | 'signup') => {
    setAuthView(view);
    setIsAuthOpen(true);
    setIsMenuOpen(false);
  };

  // ── User avatar / initials helper ──────────────────────────────────────────
  function getInitials(name: string) {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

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
              <Link href="/industry/retail-consumer-goods" className={styles.dropdownLink}>Retail &amp; Consumer Goods</Link>
              <Link href="/industry" className={styles.dropdownLink}>All Industries</Link>
            </div>
            <div className={styles.dropdownSection}>
              <h4 className={styles.dropdownHeading}>Features</h4>
              <Link href="#" className={styles.dropdownLink}>Background Remover</Link>
              <Link href="#" className={styles.dropdownLink}>AI Staging</Link>
              <Link href="#" className={styles.dropdownLink}>Virtual Models</Link>
              <Link href="#" className={styles.dropdownLink}>Upscaler &amp; Enhancer</Link>
            </div>
          </div>
        </div>

        <Link href="/pricing" className={styles.navItem}>Pricing</Link>
        <Link href="/blog" className={styles.navItem}>Blog</Link>
        <Link href="/about" className={styles.navItem}>Contact us</Link>

        {/* Auth nav item – show Login or nothing if logged in */}
        {!user && (
          <a
            href="#"
            className={styles.navItem}
            onClick={(e) => { e.preventDefault(); openAuth('login'); }}
          >
            Login
          </a>
        )}
      </div>

      <Link
        href="/create"
        className={`${styles.createButton} ${styles.desktopOnly}`}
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
      </Link>

      {/* ── Logged-out: "Start now" CTA ──────────────────────────────────────── */}
      {!user && (
        <a
          href="#"
          className={`${styles.buyNow} ${styles.desktopOnly}`}
          onClick={(e) => { e.preventDefault(); openAuth('signup'); }}
        >
          Start now
        </a>
      )}

      {/* ── Logged-in: User avatar dropdown ──────────────────────────────────── */}
      {user && (
        <div className={styles.userMenuWrapper} ref={userMenuRef}>
          <button
            className={styles.userAvatarBtn}
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            aria-label="User menu"
          >
            {user.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.fullName}
                className={styles.userAvatarImg}
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            ) : (
              <span className={styles.userAvatarInitials}>{getInitials(user.fullName)}</span>
            )}
            <ChevronDown size={14} className={`${styles.userChevron} ${isUserMenuOpen ? styles.userChevronOpen : ''}`} />
          </button>

          {isUserMenuOpen && (
            <div className={styles.userDropdown}>
              <div className={styles.userDropdownHeader}>
                <div className={styles.userDropdownName}>{user.fullName}</div>
                <div className={styles.userDropdownEmail}>{user.email}</div>
              </div>
              <div className={styles.userDropdownDivider} />
              <Link
                href="/create"
                className={styles.userDropdownItem}
                onClick={() => setIsUserMenuOpen(false)}
              >
                <LayoutDashboard size={15} />
                Dashboard
              </Link>
              <button className={styles.userDropdownItem} onClick={handleLogout}>
                <LogOut size={15} />
                Sign out
              </button>
            </div>
          )}
        </div>
      )}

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
            <Link href="/industry/retail-consumer-goods" className={styles.mobileSubNavItem} onClick={() => setIsMenuOpen(false)}>Retail &amp; Consumer Goods</Link>
            <Link href="/industry" className={styles.mobileSubNavItem} onClick={() => setIsMenuOpen(false)}>All Industries</Link>

            <div className={styles.mobileDropdownSubheading} style={{ marginTop: '0.75rem' }}>Features</div>
            <Link href="#" className={styles.mobileSubNavItem} onClick={() => setIsMenuOpen(false)}>Background Remover</Link>
            <Link href="#" className={styles.mobileSubNavItem} onClick={() => setIsMenuOpen(false)}>AI Staging</Link>
            <Link href="#" className={styles.mobileSubNavItem} onClick={() => setIsMenuOpen(false)}>Virtual Models</Link>
            <Link href="#" className={styles.mobileSubNavItem} onClick={() => setIsMenuOpen(false)}>Upscaler &amp; Enhancer</Link>
          </div>
        </div>

        <Link href="/pricing" className={styles.mobileNavItem} onClick={() => setIsMenuOpen(false)}>Pricing</Link>
        <Link href="/blog" className={styles.mobileNavItem} onClick={() => setIsMenuOpen(false)}>Blog</Link>
        <Link href="/about" className={styles.mobileNavItem} onClick={() => setIsMenuOpen(false)}>About us</Link>

        {user ? (
          <>
            <div className={styles.mobileUserInfo}>
              <span className={styles.mobileUserName}>{user.fullName}</span>
              <span className={styles.mobileUserEmail}>{user.email}</span>
            </div>
            <button
              className={styles.mobileNavItem}
              onClick={handleLogout}
              style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}
            >
              Sign out
            </button>
          </>
        ) : (
          <a
            href="#"
            className={styles.mobileNavItem}
            onClick={(e) => { e.preventDefault(); openAuth('login'); }}
          >
            Login
          </a>
        )}

        <div className={styles.mobileCreateWrapper}>
          <Link
            href="/create"
            onClick={() => setIsMenuOpen(false)}
            className={styles.createButton}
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
          </Link>
        </div>

        {!user && (
          <a
            href="#"
            className={styles.mobileBuyNow}
            onClick={(e) => { e.preventDefault(); openAuth('signup'); }}
          >
            Start now
          </a>
        )}
      </div>

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialView={authView}
      />
    </nav>
  );
}
