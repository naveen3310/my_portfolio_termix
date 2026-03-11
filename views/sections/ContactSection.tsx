// views/sections/ContactSection.tsx
import React, { useState } from 'react';
import { PROFILE } from '@/data/profile';

interface ContactSectionProps {
  contactName:    string;
  contactEmail:   string;
  contactMessage: string;
  onNameChange:    (val: string) => void;
  onEmailChange:   (val: string) => void;
  onMessageChange: (val: string) => void;
}

type SendStatus = 'idle' | 'sending' | 'success' | 'error';

export default function ContactSection({
  contactName, contactEmail, contactMessage,
  onNameChange, onEmailChange, onMessageChange,
}: ContactSectionProps) {
  const [status,   setStatus  ] = useState<SendStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSend = async () => {
    if (!contactName.trim()) { setErrorMsg('Please enter your name.'); setStatus('error'); return; }
    if (!contactEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      setErrorMsg('Please enter a valid email.'); setStatus('error'); return;
    }
    if (contactMessage.trim().length < 10) {
      setErrorMsg('Message must be at least 10 characters.'); setStatus('error'); return;
    }

    const serviceId  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey || serviceId === 'your_service_id') {
      const subject = encodeURIComponent(`Portfolio contact from ${contactName}`);
      const body    = encodeURIComponent(`Name: ${contactName}\nEmail: ${contactEmail}\n\n${contactMessage}`);
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus('sending'); setErrorMsg('');
    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.send(serviceId, templateId, {
        from_name: contactName.trim(), from_email: contactEmail.trim(),
        message: contactMessage.trim(), reply_to: contactEmail.trim(),
      }, { publicKey });
      setStatus('success');
      onNameChange(''); onEmailChange(''); onMessageChange('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to send. Please try again.');
      setStatus('error');
    }
  };

  const isDisabled = status === 'sending' || status === 'success';

  return (
    <section id="contact" className="section">
      <div className="section-label">./send_message.sh</div>
      <div className="section-title">Let&apos;s <span className="accent">Talk</span></div>

      <div className="grid-2">
        {/* Left */}
        <div>
          <p style={{ fontSize: '13px', color: 'var(--gray)', marginBottom: '24px', lineHeight: '1.8' }}>
            Open to full-time roles, internships, freelance projects, and interesting
            collaborations. If you have something to build — reach out.
          </p>
          <div style={{ display: 'flex', gap: '20px', marginTop: '16px' }}>
            {PROFILE.socials.map((link) => (
              <a key={link.title} href={link.href} target="_blank" rel="noreferrer" title={link.title}
                style={{ transition: 'transform 0.2s', display: 'inline-block' }}
                onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-4px)')}
                onMouseOut={(e)  => (e.currentTarget.style.transform = 'translateY(0)')}>
                <img src={link.icon} width={36} style={link.style} alt={link.title} />
              </a>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="card glass form-group">
          <input type="text"  placeholder="name"           value={contactName}    disabled={isDisabled} style={{ opacity: isDisabled ? 0.6 : 1 }} onChange={(e) => { onNameChange(e.target.value);    if (status === 'error') setStatus('idle'); }} />
          <input type="email" placeholder="email@domain.com" value={contactEmail} disabled={isDisabled} style={{ opacity: isDisabled ? 0.6 : 1 }} onChange={(e) => { onEmailChange(e.target.value);   if (status === 'error') setStatus('idle'); }} />
          <span style={{ fontSize: '10px', color: 'var(--gray)', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', margin: '6px 0' }}>Message</span>
          <textarea rows={4} placeholder="what are you building?" value={contactMessage} disabled={isDisabled} style={{ opacity: isDisabled ? 0.6 : 1 }} onChange={(e) => { onMessageChange(e.target.value); if (status === 'error') setStatus('idle'); }} />

          {status === 'error' && (
            <div style={{ fontSize: '11px', color: 'var(--sys-red)', marginBottom: '10px', padding: '8px 10px', border: '1px solid var(--sys-red)', borderRadius: '4px', background: 'rgba(239,68,68,0.08)' }}>
              ✕ {errorMsg}
            </div>
          )}
          {status === 'success' && (
            <div style={{ fontSize: '11px', color: 'var(--green)', marginBottom: '10px', padding: '8px 10px', border: '1px solid var(--green)', borderRadius: '4px', background: 'rgba(34,197,94,0.08)' }}>
              ✓ Message sent! I&apos;ll get back to you soon.
            </div>
          )}

          <button className="btn btn-primary" style={{ width: '100%', opacity: isDisabled ? 0.7 : 1, cursor: isDisabled ? 'not-allowed' : 'pointer' }} onClick={handleSend} disabled={isDisabled}>
            {status === 'sending' ? '⏳ Sending...' : status === 'success' ? '✓ Sent!' : '▶ Send Message'}
          </button>
        </div>
      </div>
    </section>
  );
}
