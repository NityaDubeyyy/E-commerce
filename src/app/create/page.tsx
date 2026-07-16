'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ShoppingCart, 
  Box, 
  Package, 
  BookOpen, 
  Cpu, 
  Briefcase, 
  ArrowRight, 
  ArrowLeft, 
  X, 
  Pencil,
  User,
  Camera,
  Video,
  TrendingUp,
  ShoppingBag,
  Globe,
  Tag,
  Smile,
  Activity,
  Coffee,
  Home,
  Wrench,
  Map,
  Heart,
  Sun,
  Check,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Phone,
  Calendar,
  Music,
  Settings,
  DollarSign,
  Truck
} from 'lucide-react';
import styles from './create.module.css';
import { useAuth } from '@/components/AuthContext';
import { registerUser } from '@/lib/auth';

const industries = [
  { id: 'fashion', title: 'Fashion, Apparel & Accessories', icon: ShoppingBag },
  { id: 'beauty', title: 'Beauty, Personal Care & Aesthetics', icon: Smile },
  { id: 'health', title: 'Health, Wellness & Fitness', icon: Activity },
  { id: 'food', title: 'Food, Beverage & Hospitality', icon: Coffee },
  { id: 'ecommerce', title: 'E-Commerce & Online Retail', icon: ShoppingCart },
  { id: 'marketing', title: 'Marketing, Advertising & Growth Services', icon: TrendingUp },
  { id: 'tech', title: 'Technology, Software & IT Services', icon: Cpu },
  { id: 'education', title: 'Education, Training & Coaching', icon: BookOpen },
  { id: 'professional', title: 'Professional & Business Services', icon: Briefcase },
  { id: 'realestate', title: 'Real Estate & Property Services', icon: Home },
  { id: 'home-services', title: 'Home Services & Home Improvement', icon: Wrench },
  { id: 'creative', title: 'Creative, Design & Media Services', icon: Pencil },
  { id: 'retail', title: 'Retail & Consumer Goods', icon: Tag },
  { id: 'automotive', title: 'Automotive & Transportation Services', icon: Truck },
  { id: 'entertainment', title: 'Entertainment, Events & Recreation', icon: Music },
  { id: 'travel', title: 'Travel, Tourism & Leisure', icon: Map },
  { id: 'finance', title: 'Finance, Insurance & Lending', icon: DollarSign },
  { id: 'manufacturing', title: 'Manufacturing, Production & Wholesale', icon: Settings },
  { id: 'pet-care', title: 'Pet Care & Animal Services', icon: Heart },
  { id: 'spiritual', title: 'Spiritual, Personal Development & Alternative Services', icon: Sun },
  { id: 'other', title: 'Other (please specify)', icon: Pencil }
];

export default function CreatePage() {
  const router = useRouter();
  const { user, setUser } = useAuth();
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  
  // Step 1: Goal
  const [primaryGoal, setPrimaryGoal] = useState<'get-first-sales' | 'drive-more-sales' | null>(null);
  
  // Step 2: Category
  const [sellingCategory, setSellingCategory] = useState<string | null>(null);
  const [otherCategoryText, setOtherCategoryText] = useState('');

  // Step 3: Role
  const [role, setRole] = useState<string | null>(null);
  const [otherRoleText, setOtherRoleText] = useState('');

  // Step 4: Listed Channel
  const [listedChannel, setListedChannel] = useState<string | null>(null);
  const [otherChannelText, setOtherChannelText] = useState('');

  // Step 5: Industry
  const [industry, setIndustry] = useState<string | null>(null);
  const [otherIndustryText, setOtherIndustryText] = useState('');

  // Step 7: Checked checklist items
  const [checkedItems, setCheckedItems] = useState<boolean[]>([false, false, false, false]);
  const roadmapItems = [
    "Customized Business Strategy",
    "Tailored Goal Setting",
    "Recommended AI Tools",
    "Growth Projection"
  ];

  // Step 8: Registration forms
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'other' | null>(null);

  // Step 7 Checklist animation
  useEffect(() => {
    if (step === 7) {
      setCheckedItems([false, false, false, false]);
      roadmapItems.forEach((_, idx) => {
        setTimeout(() => {
          setCheckedItems(prev => {
            const next = [...prev];
            next[idx] = true;
            return next;
          });
        }, (idx + 1) * 350);
      });
    }
  }, [step]);

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleContinue = () => {
    if (step < 8) {
      setStep(step + 1);
    } else {
      // Show success step first, then redirect
      setIsSuccess(true);
      setTimeout(() => {
        router.push('/');
      }, 2500);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!dob) {
      setError('Please enter your date of birth.');
      return;
    }
    if (!gender) {
      setError('Please select your gender.');
      return;
    }

    const result = registerUser({
      email,
      password,
      fullName,
      phone: phone || undefined,
      dob,
      gender: gender
    });

    if (!result.success) {
      setError(result.error || 'Registration failed. Please try again.');
      return;
    }

    setUser(result.user!);
    
    setIsSuccess(true);
    setTimeout(() => {
      router.push('/');
    }, 2500);
  };

  const selectGoal = (goal: 'get-first-sales' | 'drive-more-sales') => {
    setPrimaryGoal(goal);
    setTimeout(() => {
      setStep(2);
    }, 180);
  };

  const selectCategory = (category: string) => {
    setSellingCategory(category);
    if (category !== 'other') {
      setTimeout(() => {
        setStep(3);
      }, 180);
    }
  };

  const selectRole = (selectedRole: string) => {
    setRole(selectedRole);
    if (selectedRole !== 'other') {
      setTimeout(() => {
        setStep(4);
      }, 180);
    }
  };

  const selectChannel = (channel: string) => {
    setListedChannel(channel);
    if (channel !== 'other') {
      setTimeout(() => {
        setStep(5);
      }, 180);
    }
  };

  const selectIndustry = (selectedIndustry: string) => {
    setIndustry(selectedIndustry);
    if (selectedIndustry !== 'other') {
      setTimeout(() => {
        setStep(6);
      }, 180);
    }
  };

  return (
    <main className={styles.container}>
      <div className={styles.glowBg} />
      
      {/* Progress Tracker Header */}
      <div className={styles.progressHeader}>
        <div className={styles.progressInfoRow}>
          <span className={styles.progressText}>Step {step} of 8</span>
          <Link href="/" className={styles.exitLink}>
            <X size={14} />
            Exit
          </Link>
        </div>
        <div className={styles.progressSegments}>
          {Array.from({ length: 8 }).map((_, idx) => (
            <div 
              key={idx} 
              className={`${styles.progressSegment} ${idx < step ? styles.progressSegmentActive : ''}`} 
            />
          ))}
        </div>
      </div>

      <div className={styles.wizardWrapper}>
        <div className={styles.wizardCard}>
          <div className={styles.wizardInner}>
            
            {/* Header Row */}
            <div className={styles.headerRow}>
              {step > 1 && !isSuccess && (
                <button className={styles.backBtn} onClick={handleBack} type="button">
                  <ArrowLeft size={14} />
                  Back
                </button>
              )}
            </div>

            {isSuccess ? (
              <div className="text-center py-8">
                <div className={styles.successCircle}>
                  <Check size={36} />
                </div>
                <h2 className={styles.serifHeading}>Success!</h2>
                <p className={styles.subtitle} style={{ marginBottom: 0 }}>
                  Your account has been created. Redirecting to home...
                </p>
              </div>
            ) : (
              <>
                {/* STEP 1: Goal Selection */}
                {step === 1 && (
                  <div>
                    <h2 className={styles.serifHeading}>What is your primary goal?</h2>
                    <p className={styles.subtitle}>We'll tailor your experience based on your needs.</p>

                    <div className={styles.goalGrid}>
                      <div 
                        className={`${styles.goalCard} ${primaryGoal === 'get-first-sales' ? styles.goalCardActive : ''}`}
                        onClick={() => selectGoal('get-first-sales')}
                      >
                        <div className={styles.cardIconWrapper}>
                          <ShoppingCart size={22} />
                        </div>
                        <div className={styles.cardContent}>
                          <h3 className={styles.cardTitle}>Get first sales</h3>
                          <p className={styles.cardSubtitle}>Start your journey</p>
                        </div>
                      </div>

                      <div 
                        className={`${styles.goalCard} ${primaryGoal === 'drive-more-sales' ? styles.goalCardActive : ''}`}
                        onClick={() => selectGoal('drive-more-sales')}
                      >
                        <div className={styles.cardIconWrapper}>
                          <Box size={22} />
                        </div>
                        <div className={styles.cardContent}>
                          <h3 className={styles.cardTitle}>Drive more sales</h3>
                          <p className={styles.cardSubtitle}>Scale your business</p>
                        </div>
                      </div>
                    </div>

                    <button 
                      className={styles.continueBtn} 
                      onClick={handleContinue}
                      disabled={!primaryGoal}
                      type="button"
                    >
                      Continue
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {/* STEP 2: Category Selection */}
                {step === 2 && (
                  <div>
                    <h2 className={styles.serifHeading}>What are you selling?</h2>
                    <p className={styles.subtitle}>Select the category that best fits your business.</p>

                    <div className={styles.categoryList}>
                      <div 
                        className={`${styles.categoryRow} ${sellingCategory === 'physical' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectCategory('physical')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.rowIconWrapper}>
                            <Package size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Physical Products</span>
                            <span className={styles.rowSubtitle}>Items you ship</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${sellingCategory === 'digital' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectCategory('digital')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.rowIconWrapper}>
                            <BookOpen size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Digital Products</span>
                            <span className={styles.rowSubtitle}>E-books, courses</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${sellingCategory === 'saas' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectCategory('saas')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.rowIconWrapper}>
                            <Cpu size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>SaaS</span>
                            <span className={styles.rowSubtitle}>Software business</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${sellingCategory === 'services' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectCategory('services')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.rowIconWrapper}>
                            <Briefcase size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Services</span>
                            <span className={styles.rowSubtitle}>Coaching, consulting</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${sellingCategory === 'other' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectCategory('other')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.rowIconWrapper}>
                            <Pencil size={16} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Other (please specify)</span>
                            <span className={styles.rowSubtitle}>Custom type</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      {sellingCategory === 'other' && (
                        <input
                          type="text"
                          placeholder="E.g., Real estate, Art, etc."
                          className={styles.otherInput}
                          value={otherCategoryText}
                          onChange={(e) => setOtherCategoryText(e.target.value)}
                          autoFocus
                        />
                      )}
                    </div>

                    <button 
                      className={styles.continueBtn} 
                      onClick={handleContinue}
                      disabled={!sellingCategory || (sellingCategory === 'other' && !otherCategoryText.trim())}
                      type="button"
                    >
                      Continue
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {/* STEP 3: Role Selection */}
                {step === 3 && (
                  <div>
                    <h2 className={styles.serifHeading}>Which best describes your role?</h2>
                    <p className={styles.subtitle}>Help us understand how you work.</p>

                    <div className={styles.categoryList}>
                      <div 
                        className={`${styles.categoryRow} ${role === 'small-business' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectRole('small-business')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.rowIconWrapper}>
                            <Briefcase size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Small business owner</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${role === 'solopreneur' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectRole('solopreneur')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.rowIconWrapper}>
                            <User size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Solopreneur/ side hustler</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${role === 'creator' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectRole('creator')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.rowIconWrapper}>
                            <Camera size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Content creator</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${role === 'marketer' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectRole('marketer')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.rowIconWrapper}>
                            <TrendingUp size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Marketer or marketing agency</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${role === 'other' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectRole('other')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.rowIconWrapper}>
                            <Pencil size={16} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Other (please specify)</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      {role === 'other' && (
                        <input
                          type="text"
                          placeholder="Describe your role"
                          className={styles.otherInput}
                          value={otherRoleText}
                          onChange={(e) => setOtherRoleText(e.target.value)}
                          autoFocus
                        />
                      )}
                    </div>

                    <button 
                      className={styles.continueBtn} 
                      onClick={handleContinue}
                      disabled={!role || (role === 'other' && !otherRoleText.trim())}
                      type="button"
                    >
                      Continue
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {/* STEP 4: Listed Channel Selection */}
                {step === 4 && (
                  <div>
                    <h2 className={styles.serifHeading}>Where is your business listed?</h2>
                    <p className={styles.subtitle}>Select your primary sales channel.</p>

                    <div className={styles.categoryList}>
                      <div 
                        className={`${styles.categoryRow} ${listedChannel === 'shopify' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectChannel('shopify')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.blackRowIconWrapper}>
                            <ShoppingBag size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Shopify</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${listedChannel === 'social' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectChannel('social')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.blackRowIconWrapper}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                            </svg>
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Instagram or Facebook</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${listedChannel === 'website' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectChannel('website')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.blackRowIconWrapper}>
                            <Globe size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>My own website</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${listedChannel === 'etsy' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectChannel('etsy')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.blackRowIconWrapper}>
                            <Tag size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Etsy</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${listedChannel === 'tiktok' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectChannel('tiktok')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.blackRowIconWrapper}>
                            <Video size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>TikTok</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${listedChannel === 'amazon' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectChannel('amazon')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.blackRowIconWrapper}>
                            <Box size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Amazon</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${listedChannel === 'ebay' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectChannel('ebay')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.blackRowIconWrapper}>
                            <ShoppingCart size={18} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>eBay</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      <div 
                        className={`${styles.categoryRow} ${listedChannel === 'other' ? styles.categoryRowActive : ''}`}
                        onClick={() => selectChannel('other')}
                      >
                        <div className={styles.rowLeft}>
                          <div className={styles.rowIconWrapper}>
                            <Pencil size={16} />
                          </div>
                          <div className={styles.rowContent}>
                            <span className={styles.rowTitle}>Other (please specify)</span>
                          </div>
                        </div>
                        <div className={styles.radioCircle}>
                          <div className={styles.radioDot} />
                        </div>
                      </div>

                      {listedChannel === 'other' && (
                        <input
                          type="text"
                          placeholder="Enter sales channel"
                          className={styles.otherInput}
                          value={otherChannelText}
                          onChange={(e) => setOtherChannelText(e.target.value)}
                          autoFocus
                        />
                      )}
                    </div>

                    <button 
                      className={styles.continueBtn} 
                      onClick={handleContinue}
                      disabled={!listedChannel || (listedChannel === 'other' && !otherChannelText.trim())}
                      type="button"
                    >
                      Continue
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {/* STEP 5: Expanded Industry Selection */}
                {step === 5 && (
                  <div>
                    <h2 className={styles.serifHeading}>Select your industry</h2>
                    <p className={styles.subtitle}>This helps us tailor our services to your market.</p>

                    <div className={styles.categoryList}>
                      {industries.map((ind) => {
                        const Icon = ind.icon;
                        const isActive = industry === ind.id;
                        return (
                          <div 
                            key={ind.id}
                            className={`${styles.categoryRow} ${isActive ? styles.categoryRowActive : ''}`}
                            onClick={() => selectIndustry(ind.id)}
                          >
                            <div className={styles.rowLeft}>
                              {ind.id === 'other' ? (
                                <div className={styles.rowIconWrapper}>
                                  <Icon size={16} />
                                </div>
                              ) : (
                                <div className={styles.blackRowIconWrapper}>
                                  <Icon size={18} />
                                </div>
                              )}
                              <div className={styles.rowContent}>
                                <span className={styles.rowTitle}>{ind.title}</span>
                              </div>
                            </div>
                            <div className={styles.radioCircle}>
                              <div className={styles.radioDot} />
                            </div>
                          </div>
                        );
                      })}

                      {industry === 'other' && (
                        <input
                          type="text"
                          placeholder="Enter your industry"
                          className={styles.otherInput}
                          value={otherIndustryText}
                          onChange={(e) => setOtherIndustryText(e.target.value)}
                          autoFocus
                        />
                      )}
                    </div>

                    <button 
                      className={styles.continueBtn} 
                      onClick={handleContinue}
                      disabled={!industry || (industry === 'other' && !otherIndustryText.trim())}
                      type="button"
                    >
                      Continue
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {/* STEP 6: Success Testimonial */}
                {step === 6 && (
                  <div>
                    <h2 className={styles.serifHeadingItalic}>“21 sales in the first hour!”</h2>
                    
                    <div className={styles.testimonialCard}>
                      <div className={styles.userInfo}>
                        <div className={styles.avatar}>
                          RC
                        </div>
                        <div className={styles.userMeta}>
                          <span className={styles.userName}>Rosemary N. Conroy</span>
                          <div className={styles.ratingRow}>
                            <div className={styles.stars}>
                              {Array.from({ length: 5 }).map((_, idx) => (
                                <svg key={idx} className={styles.starIcon} viewBox="0 0 20 20" fill="currentColor">
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                            <span className={styles.dateText}>Nov 30, 2025</span>
                          </div>
                        </div>
                      </div>
                      <p className={styles.quoteText}>
                        “I used to post every day on Instagram and my Instagram DMs were completely dead. With RisePiks AI, my very first campaign brought 21 sales in the first hour. Just starting out and already selling!”
                      </p>
                    </div>

                    <div className={styles.visualCard}>
                      <span className={styles.visualTitle}>Sales Growth Result</span>
                      <span className={styles.growthBadge}>+350% Campaign ROI</span>
                      
                      <div className={styles.chartContainer}>
                        <svg className={styles.chartSvg} viewBox="0 0 400 100" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.25" />
                              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
                            </linearGradient>
                            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#8b5cf6" />
                              <stop offset="50%" stopColor="#d8b4fe" />
                              <stop offset="100%" stopColor="#a78bfa" />
                            </linearGradient>
                          </defs>

                          <line x1="0" y1="25" x2="400" y2="25" stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="4 4" strokeWidth="1" />
                          <line x1="0" y1="50" x2="400" y2="50" stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="4 4" strokeWidth="1" />
                          <line x1="0" y1="75" x2="400" y2="75" stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="4 4" strokeWidth="1" />

                          <path 
                            d="M 10 90 Q 120 85, 200 45 T 390 15 L 390 100 L 10 100 Z" 
                            fill="url(#chartGradient)" 
                          />

                          <path 
                            d="M 10 90 Q 120 85, 200 45 T 390 15" 
                            fill="none" 
                            stroke="url(#lineGradient)" 
                            strokeWidth="3.5" 
                            strokeLinecap="round"
                          />

                          <circle cx="10" cy="90" r="4" fill="#8b5cf6" />
                          <circle cx="200" cy="45" r="4" fill="#a78bfa" />
                          <g className={styles.chartIndicatorPoint}>
                            <circle cx="390" cy="15" r="7" fill="#8b5cf6" fillOpacity="0.3" />
                            <circle cx="390" cy="15" r="4" fill="#8b5cf6" />
                          </g>
                        </svg>
                      </div>

                      <div className={styles.editBtn} aria-label="Edit result chart">
                        <Pencil size={12} />
                      </div>
                    </div>

                    <button className={styles.continueBtn} onClick={handleContinue} type="button">
                      Continue
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {/* STEP 7: "Your plan is ready!" Checklist */}
                {step === 7 && (
                  <div>
                    <div className={styles.successCircle}>
                      <Check size={36} />
                    </div>
                    <h2 className={styles.serifHeading}>Your plan is ready!</h2>
                    <p className={styles.subtitle}>We've analyzed your needs and created a custom roadmap.</p>
                    
                    <div className={styles.roadmapCard}>
                      {roadmapItems.map((item, index) => {
                        const isItemChecked = checkedItems[index];
                        return (
                          <div 
                            key={index} 
                            className={`${styles.roadmapRow} ${isItemChecked ? styles.roadmapRowChecked : ''}`}
                          >
                            <span className={styles.roadmapTitle}>{item}</span>
                            <div className={`${styles.checkboxCircle} ${isItemChecked ? styles.checkboxCircleChecked : ''}`}>
                              {isItemChecked && (
                                <svg className={styles.checkIcon} viewBox="0 0 24 24">
                                  <polyline points="20 6 9 17 4 12" stroke="white" />
                                </svg>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <button className={styles.continueBtn} onClick={handleContinue} type="button">
                      See My Plan
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {/* STEP 8: Create Account Form */}
                {step === 8 && (
                  <div>
                    {user ? (
                      <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                        <h2 className={styles.serifHeading}>Save your custom plan</h2>
                        <p className={styles.subtitle}>
                          You are signed in as <strong>{user.email}</strong>. Save this roadmap to your profile.
                        </p>
                        <button 
                          className={styles.continueBtn} 
                          onClick={handleContinue} 
                          type="button"
                          style={{ marginTop: '1.5rem', background: '#a78bfa', boxShadow: '0 4px 14px rgba(167, 139, 250, 0.3)' }}
                        >
                          Save Plan &amp; Finish
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    ) : (
                      <div>
                        <h2 className={styles.serifHeading}>Create your account</h2>
                        <p className={styles.subtitle}>Save your progress and access your custom plan.</p>
                        
                        {error && (
                          <div style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '0.75rem', 
                            backgroundColor: '#fef2f2', 
                            border: '1px solid #fee2e2', 
                            color: '#b91c1c', 
                            padding: '0.85rem 1.25rem', 
                            borderRadius: '12px', 
                            fontSize: '0.9rem', 
                            marginBottom: '1.5rem' 
                          }} role="alert">
                            <span style={{ width: '6px', height: '6px', backgroundColor: '#b91c1c', borderRadius: '50%' }}></span>
                            {error}
                          </div>
                        )}
                        
                        <form onSubmit={handleRegisterSubmit}>
                          {/* Full Name */}
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Full Name</label>
                            <div className={styles.inputWrapper}>
                              <Pencil size={16} className={styles.inputIcon} />
                              <input 
                                type="text" 
                                placeholder="Your name" 
                                className={styles.formInput}
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                              />
                            </div>
                          </div>

                          {/* Email Address */}
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Email Address</label>
                            <div className={styles.inputWrapper}>
                              <Mail size={16} className={styles.inputIcon} />
                              <input 
                                type="email" 
                                placeholder="you@example.com" 
                                className={styles.formInput}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                              />
                            </div>
                          </div>

                          {/* Password */}
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Password</label>
                            <div className={styles.inputWrapper}>
                              <Lock size={16} className={styles.inputIcon} />
                              <input 
                                type={showPassword ? "text" : "password"} 
                                placeholder="••••••••" 
                                className={styles.formInput}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                              />
                              <button 
                                type="button" 
                                className={styles.eyeButton}
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                              </button>
                            </div>
                          </div>

                          {/* Phone Number */}
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Phone Number</label>
                            <div className={styles.inputWrapper}>
                              <Phone size={16} className={styles.inputIcon} />
                              <input 
                                type="tel" 
                                placeholder="+1 234 567 8900" 
                                className={styles.formInput}
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                              />
                            </div>
                          </div>

                          {/* Date of Birth and Gender */}
                          <div className={styles.rowGroup}>
                            <div className={styles.formGroup}>
                              <label className={styles.formLabel}>Date of Birth *</label>
                              <div className={styles.inputWrapper}>
                                <Calendar size={16} className={styles.inputIcon} />
                                <input 
                                  type="date" 
                                  className={styles.formInput}
                                  value={dob}
                                  onChange={(e) => setDob(e.target.value)}
                                  required
                                />
                              </div>
                            </div>

                            <div className={styles.formGroup}>
                              <label className={styles.formLabel}>Gender *</label>
                              <div className={styles.genderGrid}>
                                <button 
                                  type="button"
                                  className={`${styles.genderBtn} ${gender === 'male' ? styles.genderBtnActive : ''}`}
                                  onClick={() => setGender('male')}
                                >
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="10" cy="14" r="6" />
                                    <path d="M14 10 l8 -8" />
                                    <path d="M16 2 h6 v6" />
                                  </svg>
                                  Male
                                </button>
                                <button 
                                  type="button"
                                  className={`${styles.genderBtn} ${gender === 'female' ? styles.genderBtnActive : ''}`}
                                  onClick={() => setGender('female')}
                                >
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="8" r="6" />
                                    <path d="M12 14 v8" />
                                    <path d="M9 18 h6" />
                                  </svg>
                                  Female
                                </button>
                                <button 
                                  type="button"
                                  className={`${styles.genderBtn} ${gender === 'other' ? styles.genderBtnActive : ''}`}
                                  onClick={() => setGender('other')}
                                >
                                  <User size={14} />
                                  Other
                                </button>
                              </div>
                            </div>
                          </div>

                          <button 
                            className={styles.continueBtn} 
                            type="submit"
                            disabled={!fullName || !email || !password || !dob || !gender}
                            style={{ marginTop: '1.5rem', background: '#a78bfa', boxShadow: '0 4px 14px rgba(167, 139, 250, 0.3)' }}
                          >
                            Create Account
                            <ArrowRight size={16} />
                          </button>
                        </form>

                        <p className={styles.loginPrompt}>
                          Already have an account? <Link href="/login?redirect=/create" className={styles.loginLink}>Log in</Link>
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

          </div>
        </div>
      </div>
    </main>
  );
}
