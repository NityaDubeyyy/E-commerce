'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import AuthForm from './AuthForm';
import styles from './AuthModal.module.css';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialView?: 'login' | 'signup';
}

export default function AuthModal({ 
  isOpen, 
  onClose, 
  initialView = 'login' 
}: AuthModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Close on Escape key and disable body scroll
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modalContainer} ref={modalRef}>
        <button 
          onClick={onClose} 
          className={styles.closeBtn} 
          aria-label="Close authentication modal"
        >
          <X size={20} />
        </button>

        <div className={styles.modalContent}>
          <div className={styles.brandingHeader}>
            <div className={styles.logoBadge}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" stroke="none" fill="#f5f5f5" />
                <circle cx="9" cy="10" r="1.5" fill="#111" />
                <circle cx="15" cy="10" r="1.5" fill="#111" />
                <path d="M9 14s1.5 1.5 6 0" stroke="#111" fill="none" />
              </svg>
              <span>RisePiks</span>
            </div>
          </div>
          
          <AuthForm 
            initialMode={initialView} 
            onSuccess={onClose} 
          />
        </div>
      </div>
    </div>
  );
}
