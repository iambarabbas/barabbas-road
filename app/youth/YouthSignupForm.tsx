'use client';

import { useState } from 'react';

export function YouthSignupForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [honeypot, setHoneypot] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (honeypot) return; // bot trap
    setStatus('sending');
    try {
      const res = await fetch('https://formspree.io/f/xzerzvdo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, _subject: 'Youth Ministry Email List Signup', _gotcha: honeypot }),
      });
      if (res.ok) {
        setStatus('success');
        setName('');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid rgba(255,255,255,0.2)',
    background: 'rgba(255,255,255,0.08)',
    color: 'var(--white)',
    fontSize: '16px',
    outline: 'none',
    boxSizing: 'border-box',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontFamily: 'var(--font-semicond)',
    fontWeight: 700,
    fontSize: '12px',
    textTransform: 'uppercase',
    letterSpacing: '.08em',
    color: 'var(--gold-400)',
    marginBottom: '8px',
  };

  if (status === 'success') {
    return (
      <div style={{ textAlign: 'center', padding: '32px 0' }}>
        <div style={{ fontSize: '40px', marginBottom: '16px' }}>✅</div>
        <p style={{ color: 'var(--white)', fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>You're on the list!</p>
        <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '16px' }}>
          Pastor Trace will be in touch with details about Youth Discuss and Youth Connect.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '480px', margin: '0 auto' }}>
      <div>
        <label htmlFor="youth-name" style={labelStyle}>Your Name</label>
        <input
          id="youth-name"
          type="text"
          name="name"
          required
          placeholder="Parent or student name"
          value={name}
          onChange={e => setName(e.target.value)}
          style={inputStyle}
        />
      </div>
      <div>
        <label htmlFor="youth-email" style={labelStyle}>Email Address</label>
        <input
          id="youth-email"
          type="email"
          name="email"
          required
          placeholder="your@email.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={inputStyle}
        />
      </div>
      {/* Honeypot — hidden from humans, bots fill it */}
      <input
        type="text"
        name="_gotcha"
        value={honeypot}
        onChange={e => setHoneypot(e.target.value)}
        style={{ display: 'none' }}
        aria-hidden="true"
        tabIndex={-1}
        autoComplete="off"
      />
      <button
        type="submit"
        disabled={status === 'sending'}
        style={{
          background: 'var(--gold-400)',
          color: 'var(--ink-900)',
          border: 'none',
          borderRadius: 'var(--radius-md)',
          padding: '14px 32px',
          fontFamily: 'var(--font-semicond)',
          fontWeight: 700,
          fontSize: '14px',
          textTransform: 'uppercase',
          letterSpacing: '.06em',
          cursor: status === 'sending' ? 'not-allowed' : 'pointer',
          opacity: status === 'sending' ? 0.7 : 1,
          transition: 'opacity 0.2s',
        }}
      >
        {status === 'sending' ? 'Sending…' : 'Subscribe'}
      </button>
      {status === 'error' && (
        <p style={{ color: '#f87171', fontSize: '14px', textAlign: 'center', margin: 0 }}>
          Something went wrong. Please try again or email{' '}
          <a href="mailto:trace@barabbas.com" style={{ color: '#f87171' }}>trace@barabbas.com</a> directly.
        </p>
      )}
    </form>
  );
}
