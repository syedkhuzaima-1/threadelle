'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, Scissors, Yarn, Calendar, Image as ImageIcon, Sparkles, Check, Loader2, ArrowRight, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const budgetRanges = [
  { value: 'under-50', label: 'Under $50', description: 'Simple accessories, small items' },
  { value: '50-100', label: '$50 - $100', description: 'Hats, mittens, baby items' },
  { value: '100-200', label: '$100 - $200', description: 'Scarves, shawls, small blankets' },
  { value: '200-350', label: '$200 - $350', description: 'Sweaters, cardigans, medium blankets' },
  { value: '350-500', label: '$350 - $500', description: 'Large blankets, complex garments' },
  { value: '500+', label: '$500+', description: 'Heirloom pieces, intricate designs' },
];

const itemTypes = [
  { value: 'hats', label: 'Hat / Beanie', icon: '🧢' },
  { value: 'scarves', label: 'Scarf / Wrap', icon: '🧣' },
  { value: 'sweaters', label: 'Sweater / Cardigan', icon: '🧶' },
  { value: 'blankets', label: 'Blanket / Throw', icon: '🛏️' },
  { value: 'accessories', label: 'Accessories (bag, mittens, etc.)', icon: '👜' },
  { value: 'baby', label: 'Baby Items', icon: '👶' },
  { value: 'home-decor', label: 'Home Decor', icon: '🏠' },
  { value: 'custom', label: 'Something Else', icon: '✨' },
];

const customOrderSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters').max(100),
  customerEmail: z.string().email('Please enter a valid email address'),
  customerPhone: z.string().regex(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/, 'Please enter a valid phone number').optional().or(z.literal('')),
  itemType: z.enum(['hats', 'scarves', 'sweaters', 'blankets', 'accessories', 'baby', 'home-decor', 'custom']),
  description: z.string().min(20, 'Please describe your vision in at least 20 characters').max(3000),
  inspirationImages: z.array(z.string().url()).max(5).optional(),
  preferredColors: z.array(z.string().max(50)).max(10).optional(),
  yarnPreferences: z.string().max(500).optional(),
  sizeRequirements: z.string().max(500).optional(),
  deadline: z.string().optional(),
  budgetRange: z.enum(['under-50', '50-100', '100-200', '200-350', '350-500', '500+']),
  notes: z.string().max(1000).optional(),
});

type CustomOrderFormData = z.infer<typeof customOrderSchema>;

export default function CustomOrderPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
  } = useForm<CustomOrderFormData>({
    resolver: zodResolver(customOrderSchema),
    mode: 'onChange',
    defaultValues: {
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      itemType: 'custom',
      description: '',
      preferredColors: [],
      yarnPreferences: '',
      sizeRequirements: '',
      deadline: '',
      budgetRange: '100-200',
      notes: '',
    },
  });

  const watchedItemType = watch('itemType');
  const watchedBudget = watch('budgetRange');
  const watchedColors = watch('preferredColors');

  const handleColorAdd = (color: string) => {
    const colors = watchedColors || [];
    if (color && !colors.includes(color) && colors.length < 10) {
      setValue('preferredColors', [...colors, color]);
    }
  };

  const handleColorRemove = (colorToRemove: string) => {
    const colors = watchedColors || [];
    setValue('preferredColors', colors.filter((c) => c !== colorToRemove));
  };

  const handleInspirationAdd = (url: string) => {
    // In production, this would upload to cloud storage and return URL
    // For now, just simulate
    console.log('Add inspiration image:', url);
  };

  const onSubmit = async (data: CustomOrderFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch('/api/custom-orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit custom order');
      }

      setSubmitStatus('success');
      setStep(4); // Success step
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleWhatsAppClick = () => {
    const data = watch();
    const message = `Hello Threadelle! I'd love to discuss a custom order.

Item: ${itemTypes.find(t => t.value === data.itemType)?.label}
Budget: ${budgetRanges.find(b => b.value === data.budgetRange)?.label}
Description: ${data.description}

Name: ${data.customerName}
Email: ${data.customerEmail}
${data.customerPhone ? `Phone: ${data.customerPhone}` : ''}`;

    window.open(
      `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '1234567890'}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  };

  return (
    <main className="min-h-screen pt-20">
      {/* Page Header */}
      <section className="section-sm bg-threadelle-background-tertiary relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-threadelle-terracotta-100/50 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-threadelle-accent-mustard-100/50 rounded-full blur-3xl" />
        </div>

        <div className="relative container-threadelle">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="badge-accent mb-4 inline-block">Bespoke Service</span>
            <h1 className="font-heading text-display-sm sm:text-display-md font-medium text-threadelle-text-dark-brown mb-4 text-balance">
              Let\'s Create Something{' '}
              <span className="text-gradient-primary">Unique Together</span>
            </h1>
            <p className="font-body text-body-lg text-threadelle-text-warm-brown leading-relaxed">
              Have a vision that\'s uniquely yours? From heirloom blankets in your grandmother\'s colors
              to a sweater designed for your exact measurements — we collaborate with you to bring
              your dream piece to life.
            </p>
          </motion.div>

          {/* Progress Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="mt-10 flex items-center justify-center gap-2"
            role="progressbar"
            aria-valuenow={step}
            aria-valuemin={1}
            aria-valuemax={4}
            aria-label="Custom order progress"
          >
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center font-body text-body-sm font-medium transition-all duration-300',
                    s < step
                      ? 'bg-threadelle-terracotta-400 text-white'
                      : s === step
                      ? 'bg-threadelle-terracotta-100 text-threadelle-terracotta-600 ring-2 ring-threadelle-terracotta-400'
                      : 'bg-threadelle-background-tertiary text-threadelle-text-muted'
                  )}
                >
                  {s < step ? <Check className="w-5 h-5" /> : s}
                </div>
                {s < 4 && (
                  <div
                    className={cn(
                      'hidden md:block w-16 h-px',
                      s < step ? 'bg-threadelle-terracotta-400' : 'bg-threadelle-terracotta-100'
                    )}
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
            <div className="hidden md:flex flex-col items-center mt-6 gap-1" style={{ width: '80px' }}>
              <span className="font-body text-caption text-threadelle-text-muted">Details</span>
              <span className="font-body text-caption text-threadelle-text-muted">Design</span>
              <span className="font-body text-caption text-threadelle-text-muted">Review</span>
              <span className="font-body text-caption text-threadelle-text-muted">Complete</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="section bg-threadelle-background">
        <div className="container-threadelle">
          <div className="max-w-3xl mx-auto">
            {submitStatus === 'success' ? (
              <SuccessState onWhatsAppClick={handleWhatsAppClick} />
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
                {/* Step 1: Your Details */}
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: step === 1 ? 1 : 0, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <FormStepHeader step={1} title="Your Details" description="Let us know how to reach you" icon={Mail} />

                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      label="Full Name"
                      icon={Mail}
                      error={errors.customerName?.message}
                      required
                    >
                      <input
                        {...register('customerName')}
                        type="text"
                        placeholder="Your name"
                        className={cn('input', errors.customerName && 'input-error')}
                        autoComplete="name"
                        aria-invalid={!!errors.customerName}
                      />
                    </FormField>

                    <FormField
                      label="Email Address"
                      icon={Mail}
                      error={errors.customerEmail?.message}
                      required
                    >
                      <input
                        {...register('customerEmail')}
                        type="email"
                        placeholder="you@email.com"
                        className={cn('input', errors.customerEmail && 'input-error')}
                        autoComplete="email"
                        aria-invalid={!!errors.customerEmail}
                      />
                    </FormField>

                    <FormField
                      label="Phone (Optional)"
                      icon={Phone}
                      error={errors.customerPhone?.message}
                    >
                      <input
                        {...register('customerPhone')}
                        type="tel"
                        placeholder="+1 (234) 567-890"
                        className={cn('input', errors.customerPhone && 'input-error')}
                        autoComplete="tel"
                        aria-invalid={!!errors.customerPhone}
                      />
                    </FormField>
                  </div>

                  <div className="flex justify-end mt-4">
                    <button type="button" onClick={nextStep} className="btn-primary btn-pill" disabled={!!errors.customerName || !!errors.customerEmail}>
                      Continue
                      <ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>

                {/* Step 2: Your Vision */}
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: step === 2 ? 1 : 0, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <FormStepHeader step={2} title="Your Vision" description="Tell us what you\'re dreaming of" icon={Sparkles} />

                  <FormField label="What would you like created?" icon={Scissors} required>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Item type">
                      {itemTypes.map((type) => (
                        <label
                          key={type.value}
                          className={cn(
                            'relative cursor-pointer',
                            watchedItemType === type.value && 'ring-2 ring-threadelle-terracotta-400'
                          )}
                        >
                          <input
                            type="radio"
                            value={type.value}
                            {...register('itemType')}
                            className="sr-only"
                            aria-label={type.label}
                          />
                          <div className={cn(
                            'p-4 rounded-xl border-2 transition-all duration-200 text-center',
                            watchedItemType === type.value
                              ? 'border-threadelle-terracotta-400 bg-threadelle-terracotta-50'
                              : 'border-threadelle-terracotta-100 hover:border-threadelle-terracotta-300'
                          )}>
                            <span className="text-2xl block mb-2" aria-hidden="true">{type.icon}</span>
                            <span className="font-body text-body-sm font-medium text-threadelle-text-dark-brown block">
                              {type.label}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                    {errors.itemType && (
                      <p className="form-error" role="alert">{errors.itemType.message}</p>
                    )}
                  </FormField>

                  <FormField label="Describe your vision" icon={Yarn} required error={errors.description?.message}>
                    <textarea
                      {...register('description')}
                      rows={5}
                      placeholder="Tell us about your dream piece — colors, style, inspiration, special details, who it's for, the occasion... The more detail, the better we can bring your vision to life!"
                      className={cn('input min-h-[120px] resize-y', errors.description && 'input-error')}
                      aria-invalid={!!errors.description}
                    />
                    <p className="font-body text-caption text-threadelle-text-muted mt-1">
                      Minimum 20 characters. Share colors, textures, patterns, inspiration photos, occasions, recipient details...
                    </p>
                  </FormField>

                  <FormField label="Preferred Colors" icon={ImageIcon} error={errors.preferredColors?.message}>
                    <div className="space-y-3">
                      <ColorInput
                        value={watchedColors || []}
                        onAdd={handleColorAdd}
                        onRemove={handleColorRemove}
                        maxColors={10}
                      />
                      <p className="font-body text-caption text-threadelle-text-muted">
                        Add up to 10 colors. You can use names like "terracotta", "forest green", "mustard", or hex codes like "#E08A7A".
                      </p>
                    </div>
                  </FormField>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField label="Yarn Preferences (Optional)" icon={Yarn}>
                      <textarea
                        {...register('yarnPreferences')}
                        rows={3}
                        placeholder="e.g., 'Prefer merino wool', 'Want organic cotton only', 'Alpaca blend for extra warmth'..."
                        className="input min-h-[80px] resize-y"
                      />
                    </FormField>

                    <FormField label="Size Requirements (Optional)" icon={Ruler}>
                      <textarea
                        {...register('sizeRequirements')}
                        rows={3}
                        placeholder="e.g., 'Adult Medium', 'Head circumference 22in', 'Blanket 50x60in', 'Newborn 0-3 months'..."
                        className="input min-h-[80px] resize-y"
                      />
                    </FormField>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField label="Target Date (Optional)" icon={Calendar}>
                      <input
                        {...register('deadline')}
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        className="input"
                      />
                      <p className="font-body text-caption text-threadelle-text-muted mt-1">
                        When do you need it by? We'll let you know if your timeline is feasible.
                      </p>
                    </FormField>

                    <FormField label="Budget Range" icon={ImageIcon} required error={errors.budgetRange?.message}>
                      <select
                        {...register('budgetRange')}
                        className={cn('input', errors.budgetRange && 'input-error')}
                        aria-invalid={!!errors.budgetRange}
                      >
                        {budgetRanges.map((range) => (
                          <option key={range.value} value={range.value}>
                            {range.label} — {range.description}
                          </option>
                        ))}
                      </select>
                      {errors.budgetRange && (
                        <p className="form-error" role="alert">{errors.budgetRange.message}</p>
                      )}
                    </FormField>
                  </div>

                  <FormField label="Additional Notes (Optional)" icon={Sparkles}>
                    <textarea
                      {...register('notes')}
                      rows={3}
                      placeholder="Anything else we should know? Allergies, specific techniques, gift message, packaging requests..."
                      className="input min-h-[80px] resize-y"
                    />
                  </FormField>

                  <div className="flex justify-between mt-4">
                    <button type="button" onClick={prevStep} className="btn-secondary btn-pill">
                      <ArrowRight className="w-5 h-5 rotate-180" aria-hidden="true" />
                      Back
                    </button>
                    <button type="button" onClick={nextStep} className="btn-primary btn-pill" disabled={!!errors.itemType || !!errors.description || !!errors.budgetRange}>
                      Continue
                      <ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>

                {/* Step 3: Review & Submit */}
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: step === 3 ? 1 : 0, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <FormStepHeader step={3} title="Review & Submit" description="Double-check everything looks good" icon={Check} />

                  <div className="bg-white rounded-2xl border border-threadelle-terracotta-100 p-6 space-y-6">
                    <ReviewSection label="Contact" value={`${watch('customerName')} • ${watch('customerEmail')}${watch('customerPhone') ? ` • ${watch('customerPhone')}` : ''}`} />
                    <ReviewSection label="Item Type" value={itemTypes.find(t => t.value === watchedItemType)?.label} />
                    <ReviewSection label="Description" value={watch('description')?.slice(0, 150) + '...'} />
                    <ReviewSection label="Colors" value={(watch('preferredColors') || []).join(', ') || 'Not specified'} />
                    <ReviewSection label="Budget" value={budgetRanges.find(b => b.value === watchedBudget)?.label} />
                    <ReviewSection label="Target Date" value={watch('deadline') || 'Flexible'} />
                  </div>

                  {submitStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="alert-error"
                      role="alert"
                    >
                      <span className="w-5 h-5 flex-shrink-0" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-full h-full">
                          <circle cx="12" cy="12" r="10" />
                          <line x1="15" y1="9" x2="9" y2="15" />
                          <line x1="9" y1="9" x2="15" y2="15" />
                        </svg>
                      </span>
                      {errorMessage}
                    </motion.div>
                  )}

                  <div className="flex justify-between mt-4">
                    <button type="button" onClick={prevStep} className="btn-secondary btn-pill">
                      <ArrowRight className="w-5 h-5 rotate-180" aria-hidden="true" />
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary btn-pill btn-lg"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Custom Order</span>
                          <ArrowRight className="w-5 h-5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="font-body text-caption text-threadelle-text-muted text-center mt-4">
                    By submitting, you agree to our{' '}
                    <a href="/terms" className="underline hover:text-threadelle-terracotta-500">Terms of Service</a>
                    {' '}and{' '}
                    <a href="/privacy" className="underline hover:text-threadelle-terracotta-500">Privacy Policy</a>
                    {'. '}We\'ll respond within 24-48 hours.
                  </p>
                </motion.div>
              </form>
            )}

            {/* WhatsApp Quick Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
              className="mt-12 p-6 bg-threadelle-terracotta-50 rounded-2xl border border-threadelle-terracotta-100 text-center"
            >
              <MessageCircle className="w-12 h-12 mx-auto mb-4 text-threadelle-terracotta-400" aria-hidden="true" />
              <h3 className="font-heading text-heading-md font-medium text-threadelle-text-dark-brown mb-2">
                Prefer to Chat on WhatsApp?
              </h3>
              <p className="font-body text-body text-threadelle-text-warm-brown mb-4 max-w-md mx-auto">
                Skip the form and message us directly. We'll guide you through the process in real time.
              </p>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '1234567890'}?text=Hello%20Threadelle!%20I%27d%20love%20to%20discuss%20a%20custom%20order.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp btn-pill btn-lg inline-flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Message Us on WhatsApp</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}

function FormStepHeader({ step, title, description, icon: Icon }: { step: number; title: string; description: string; icon: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-3">
        <span className="badge-primary text-caption font-mono">Step {step} of 3</span>
        <div className="w-10 h-10 rounded-xl bg-threadelle-terracotta-50 flex items-center justify-center">
          <Icon className="w-5 h-5 text-threadelle-terracotta-500" aria-hidden="true" />
        </div>
      </div>
      <h2 className="font-heading text-heading-lg font-medium text-threadelle-text-dark-brown mb-1">{title}</h2>
      <p className="font-body text-body text-threadelle-text-muted">{description}</p>
    </div>
  );
}

function FormField({ label, icon: Icon, children, error, required }: { label: string; icon: React.ComponentType<{ className?: string }>; children: React.ReactNode; error?: string; required?: boolean }) {
  return (
    <div className="space-y-2">
      <label className={cn('label flex items-center gap-2', required && 'text-threadelle-text-dark-brown')}>
        <Icon className="w-5 h-5 text-threadelle-terracotta-400" aria-hidden="true" />
        {label}
        {required && <span className="text-threadelle-accent-burgundy-500" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}

function ColorInput({ value, onAdd, onRemove, maxColors }: { value: string[]; onAdd: (color: string) => void; onRemove: (color: string) => void; maxColors: number }) {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      onAdd(inputValue.trim());
      setInputValue('');
    }
    if (e.key === ',' && inputValue.trim()) {
      e.preventDefault();
      onAdd(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {value.map((color, index) => (
          <span
            key={index}
            className={cn(
              'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-caption font-medium transition-all duration-200',
              color.startsWith('#')
                ? `bg-[${color}]20 text-[${color}] border border-[${color}]40`
                : 'bg-threadelle-terracotta-100 text-threadelle-terracotta-800 border border-threadelle-terracotta-200'
            )}
          >
            {color.startsWith('#') && (
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
            )}
            {color}
            <button
              type="button"
              onClick={() => onRemove(color)}
              className="w-4 h-4 flex items-center justify-center rounded-full hover:bg-black/10"
              aria-label={`Remove ${color}`}
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </span>
        ))}
      </div>

      {value.length < maxColors && (
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add color (press Enter or comma)..."
          className="input"
          aria-label="Add color"
        />
      )}

      {value.length >= maxColors && (
        <p className="font-body text-caption text-threadelle-text-muted">
          Maximum {maxColors} colors reached
        </p>
      )}
    </div>
  );
}

function ReviewSection({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-4 bg-threadelle-background-tertiary rounded-xl">
      <span className="font-body text-caption text-threadelle-text-muted uppercase tracking-wider min-w-[120px] sm:min-w-[140px]">
        {label}
      </span>
      <span className="font-body text-body text-threadelle-text-dark-brown truncate">{value}</span>
    </div>
  );
}

function SuccessState({ onWhatsAppClick }: { onWhatsAppClick: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'bounce-gentle' }}
      className="text-center py-16"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, ease: 'bounce-gentle', delay: 0.2 }}
        className="w-24 h-24 mx-auto mb-6 rounded-full bg-threadelle-accent-forest-green-100 flex items-center justify-center"
      >
        <Check className="w-12 h-12 text-threadelle-accent-forest-green-500" aria-hidden="true" />
      </motion.div>

      <h2 className="font-heading text-display-sm font-medium text-threadelle-text-dark-brown mb-4">
        Request Submitted!
      </h2>

      <p className="font-body text-body-lg text-threadelle-text-warm-brown mb-8 max-w-md mx-auto leading-relaxed">
        Thank you for trusting us with your vision. We\'ve received your custom order request and will
        reach out within 24-48 hours to discuss the details, share yarn options, and provide a quote.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
        <button onClick={onWhatsAppClick} className="btn-whatsapp btn-pill btn-lg">
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span>Continue on WhatsApp</span>
        </button>
        <a href="/shop" className="btn-outline btn-pill btn-lg">
          Browse Collection
        </a>
      </div>

      <div className="p-4 bg-threadelle-terracotta-50 rounded-xl border border-threadelle-terracotta-100 max-w-md mx-auto">
        <p className="font-body text-body-sm text-threadelle-terracotta-800">
          <strong>What happens next?</strong>
        </p>
        <ul className="font-body text-body-sm text-threadelle-terracotta-700 mt-3 space-y-2 text-left">
          <li className="flex items-start gap-2">• We review your request and check yarn availability</li>
          <li className="flex items-start gap-2">• We send yarn swatches and a detailed quote via email/WhatsApp</li>
          <li className="flex items-start gap-2">• You approve the design and we begin crafting</li>
          <li className="flex items-start gap-2">• We share progress photos throughout creation</li>
        </ul>
      </div>
    </motion.div>
  );
}

import { useState } from 'react';