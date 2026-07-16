'use client';

import { useState } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff, User, Phone, Calendar, ArrowRight, Check } from 'lucide-react';
import { registerUser, loginUser } from '@/lib/auth';
import { useAuth } from '@/components/AuthContext';
import styles from './AuthForm.module.css';

interface AuthFormProps {
  initialMode?: 'login' | 'signup';
  onSuccess?: () => void;
  onSwitchMode?: (mode: 'login' | 'signup') => void;
  /** Where to navigate after successful auth. Defaults to '/create'. */
  redirectTo?: string;
}

export default function AuthForm({
  initialMode = 'login',
  onSuccess,
  onSwitchMode,
  redirectTo = '/create',
}: AuthFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const redirectParam = searchParams?.get('redirect');
  const targetRedirect = redirectParam || redirectTo;
  const { setUser } = useAuth();

  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleModeSwitch = (newMode: 'login' | 'signup') => {
    if (onSwitchMode) {
      onSwitchMode(newMode);
    } else if (pathname === '/login' || pathname === '/signup') {
      const searchStr = searchParams?.toString() ? `?${searchParams.toString()}` : '';
      router.push(`/${newMode}${searchStr}`);
    } else {
      setMode(newMode);
      setErrorMessage('');
      setIsSuccess(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // ── Client-side validation ─────────────────────────────────────────────
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }
    if (mode === 'signup' && !fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    setIsLoading(true);

    // Small delay so the spinner feels intentional
    await new Promise((r) => setTimeout(r, 600));

    // ── Real auth call ─────────────────────────────────────────────────────
    const result =
      mode === 'signup'
        ? registerUser({ email, password, fullName, phone, dob, gender })
        : loginUser({ email, password });

    setIsLoading(false);

    if (!result.success) {
      setErrorMessage(result.error || 'Something went wrong. Please try again.');
      return;
    }

    // Persist user in context
    setUser(result.user!);
    setIsSuccess(true);

    // After success animation, navigate or call callback
    setTimeout(() => {
      if (onSuccess) {
        onSuccess();
      } else {
        router.push(targetRedirect);
      }
    }, 1600);
  };

  // ── Success screen ─────────────────────────────────────────────────────────
  if (isSuccess) {
    return (
      <div className={styles.successWrapper}>
        <div className={styles.successIconOuter}>
          <div className={styles.successIconInner}>
            <Check size={36} className={styles.checkIcon} />
          </div>
        </div>
        <h3 className={styles.successTitle}>
          {mode === 'login' ? 'Welcome Back!' : 'Welcome to RisePiks!'}
        </h3>
        <p className={styles.successSub}>
          {mode === 'login'
            ? 'You have successfully signed in.'
            : 'Your account has been created successfully.'}
        </p>
        <div className={styles.loadingPulse}>
          <span>Redirecting</span>
          <span className={styles.dots}>...</span>
        </div>
      </div>
    );
  }

  // ── Form ──────────────────────────────────────────────────────────────────
  return (
    <div className={styles.formContainer}>
      <div className={styles.authHeader}>
        <h2 className={styles.authTitle}>
          {mode === 'login' ? 'Sign in to RisePiks' : 'Create your account'}
        </h2>
        <p className={styles.authSub}>
          {mode === 'login'
            ? 'Enter your credentials to access your dashboard'
            : 'Get started with studio-quality AI photography'}
        </p>
      </div>

      {errorMessage && (
        <div className={styles.errorAlert} role="alert">
          <span className={styles.errorDot}></span>
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        {mode === 'signup' && (
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Full Name</label>
            <div className={styles.inputWrapper}>
              <User size={18} className={styles.inputIcon} />
              <input
                type="text"
                placeholder="John Doe"
                className={styles.formInput}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
                required
              />
            </div>
          </div>
        )}

        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Email Address</label>
          <div className={styles.inputWrapper}>
            <Mail size={18} className={styles.inputIcon} />
            <input
              type="email"
              placeholder="you@example.com"
              className={styles.formInput}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete={mode === 'login' ? 'email' : 'email'}
              required
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Password</label>
          <div className={styles.inputWrapper}>
            <Lock size={18} className={styles.inputIcon} />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              className={styles.formInput}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              required
            />
            <button
              type="button"
              className={styles.passwordToggle}
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {mode === 'login' && (
            <button type="button" className={styles.forgotLink}>
              Forgot password?
            </button>
          )}
        </div>

        {mode === 'signup' && (
          <>
            <div className={styles.formRow}>
              <div className={styles.formGroup} style={{ flex: 1 }}>
                <label className={styles.formLabel}>Phone (Optional)</label>
                <div className={styles.inputWrapper}>
                  <Phone size={18} className={styles.inputIcon} />
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className={styles.formInput}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div className={styles.formGroup} style={{ flex: 1 }}>
                <label className={styles.formLabel}>Date of Birth</label>
                <div className={styles.inputWrapper}>
                  <Calendar size={18} className={styles.inputIcon} />
                  <input
                    type="date"
                    className={styles.formInput}
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Gender</label>
              <div className={styles.genderContainer}>
                {(['male', 'female', 'other'] as const).map((g) => (
                  <label
                    key={g}
                    className={`${styles.genderCard} ${gender === g ? styles.genderCardActive : ''}`}
                  >
                    <input
                      type="radio"
                      name="gender"
                      value={g}
                      checked={gender === g}
                      onChange={() => setGender(g)}
                      className={styles.hiddenRadio}
                    />
                    <span>{g.charAt(0).toUpperCase() + g.slice(1)}</span>
                  </label>
                ))}
              </div>
            </div>
          </>
        )}

        <button
          type="submit"
          className={styles.submitBtn}
          disabled={isLoading}
          id={mode === 'login' ? 'login-submit-btn' : 'signup-submit-btn'}
        >
          {isLoading ? (
            <span className={styles.spinner}></span>
          ) : (
            <>
              {mode === 'login' ? 'Sign In' : 'Create Account'}
              <ArrowRight size={18} className={styles.arrowIcon} />
            </>
          )}
        </button>
      </form>

      <div className={styles.dividerContainer}>
        <span className={styles.dividerLine}></span>
        <span className={styles.dividerText}>or continue with</span>
        <span className={styles.dividerLine}></span>
      </div>

      <div className={styles.socialGrid}>
        <button
          type="button"
          className={styles.socialBtn}
          onClick={() => setErrorMessage('Google sign-in coming soon!')}
        >
          <svg className={styles.socialIcon} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.137 4.114-3.324 0-6.021-2.697-6.021-6.02 0-3.324 2.697-6.021 6.02-6.021 1.444 0 2.76.518 3.793 1.385l3.14-3.14C18.896 2.72 15.82 1.5 12.24 1.5 6.442 1.5 1.74 6.202 1.74 12s4.702 10.5 10.5 10.5c5.776 0 10.364-4.148 10.364-10.5 0-.585-.053-1.154-.15-1.715H12.24z" />
          </svg>
          Google
        </button>
        <button
          type="button"
          className={styles.socialBtn}
          onClick={() => setErrorMessage('Apple sign-in coming soon!')}
        >
          <svg className={styles.socialIcon} viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.365 1.43c-.245 1.63-.88 3.222-2.226 4.8-1.4 1.638-3.12 2.86-5.08 2.535C8.91 7.15 9.61 5.485 10.985 3.88c1.378-1.61 3.125-2.67 4.985-2.45h.395zm4.845 15.65c-.09.305-.98 3.39-3.23 6.705-1.95 2.87-3.985 2.875-4.025 2.875-.72 0-2.315-.99-4.21-.99-1.925 0-3.645.975-4.265.99-.68.015-2.67-.11-4.705-3.055C-1.575 18.06-2.52 11.235.885 6.04c1.69-2.58 4.35-4.22 7.23-4.26 2.19-.03 4.265 1.49 5.61 1.49 1.34 0 3.87-1.815 6.51-1.55 1.105.045 4.21.445 6.2 3.355-1.615.975-2.695 2.765-2.695 5.09 0 2.85 2.375 4.195 2.4 4.205-.025.075-.41 1.41-1.37 2.71z" />
          </svg>
          Apple
        </button>
      </div>

      <p className={styles.switchModePrompt}>
        {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
        <button
          type="button"
          className={styles.switchModeLink}
          onClick={() => handleModeSwitch(mode === 'login' ? 'signup' : 'login')}
        >
          {mode === 'login' ? 'Sign Up' : 'Log In'}
        </button>
      </p>
    </div>
  );
}
