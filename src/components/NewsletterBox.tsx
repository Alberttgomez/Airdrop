import { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import type { NewsletterFormat } from '../types';
import { AppLink } from './AppLink';

interface NewsletterBoxProps {
  compact?: boolean;
  onNavigate?: (path: string) => void;
}

export function NewsletterBox({ compact = false, onNavigate }: NewsletterBoxProps) {
  const [email, setEmail] = useState('');
  const [format, setFormat] = useState<NewsletterFormat | 'Both'>('Both');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusMsg('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          format,
          website_hp: honeypot,
        }),
      });
      const data = (await res.json()) as {
        subscribed?: boolean;
        emailProviderConfigured?: boolean;
        error?: string;
      };
      if (!res.ok || !data.subscribed) {
        setErrorMsg(data.error || 'Could not save subscription right now.');
      } else {
        setStatusMsg(
          data.emailProviderConfigured
            ? 'Subscribed! Check your inbox for future Dropty briefings.'
            : 'Subscription saved securely. Email dispatch will begin once the owner activates email delivery.'
        );
        setEmail('');
      }
    } catch {
      setErrorMsg(
        'Newsletter subscription API is currently offline. Please try again shortly or browse the public archive.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-label="Newsletter subscription"
      className={`t-card-lime rounded-2xl ${compact ? 'p-6' : 'p-7 sm:p-10'}`}
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <span className="t-eyebrow-lime">DROPTY BRIEFINGS</span>
          <h2
            className={`mt-2 font-display font-medium text-white ${
              compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            Your edge in <span className="text-[#d3f372]">crypto intelligence.</span>
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#cecece] sm:text-sm">
            Get verified crypto news, live market updates, and airdrop research written by Albert
            Gomez—delivered to your inbox when briefings publish. Unsubscribe anytime.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-3" noValidate>
          {/* Honeypot anti-spam field */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />

          <div className="flex flex-wrap gap-2 text-[11px]">
            {(['Both', 'Dropty Daily', 'Dropty Weekly'] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFormat(opt)}
                className={`rounded-full border px-3 py-1 font-mono transition ${
                  format === opt
                    ? 'border-[#d3f372] bg-[#d3f372]/15 text-[#d3f372]'
                    : 'border-white/15 bg-[#141414] text-[#9a9a9a] hover:text-white'
                }`}
              >
                {opt === 'Both'
                  ? 'Briefings + Weekly'
                  : opt === 'Dropty Daily'
                    ? 'Dropty Briefings'
                    : opt}
              </button>
            ))}
          </div>

          <label htmlFor="newsletter-email-input" className="block text-xs font-medium text-[#d8dad6]">
            Email address
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              id="newsletter-email-input"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              aria-label="Email address for Dropty newsletter"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="min-h-[48px] flex-1 rounded-full border border-white/20 bg-[#141414] px-4 py-3 text-sm text-white placeholder-[#b0b5ae] focus:border-[#d3f372] focus:outline-none"
            />
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#d3f372] px-6 py-3 text-sm font-semibold text-[#09090a] transition hover:bg-[#e1f99a] disabled:opacity-60"
            >
              <Mail className="h-4 w-4" />
              <span>{submitting ? 'Saving...' : 'Subscribe'}</span>
            </button>
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs text-rose-400">
              {errorMsg}
            </p>
          )}
          {statusMsg && (
            <p className="flex items-center gap-1.5 text-xs text-[#d3f372]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{statusMsg}</span>
            </p>
          )}

          <p className="text-[11px] text-[#9a9a9a]">
            No spam, no hype. Read our{' '}
            {onNavigate ? (
              <AppLink href="/privacy" onNavigate={onNavigate} className="underline hover:text-white">
                Privacy Policy
              </AppLink>
            ) : (
              'Privacy Policy'
            )}{' '}
            or browse the{' '}
            {onNavigate ? (
              <AppLink href="/newsletter" onNavigate={onNavigate} className="text-[#d3f372] underline">
                public archive
              </AppLink>
            ) : (
              'public archive'
            )}
            .
          </p>
        </form>
      </div>
    </section>
  );
}
