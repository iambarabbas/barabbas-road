'use client';

import { useEffect, useRef, useState } from 'react';
import { YouthSignupForm } from './YouthSignupForm';

// The number at the end of the Jotform link (https://form.jotform.com/<number>).
// While this is empty, the page shows the original signup form instead.
const JOTFORM_ID = '';

export function YouthJotform() {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(480);

  useEffect(() => {
    // Jotform posts "setHeight:<px>:<formId>" so the frame can fit its content.
    const onMessage = (e: MessageEvent) => {
      if (e.source !== ref.current?.contentWindow || typeof e.data !== 'string') return;
      const [action, value] = e.data.split(':');
      const px = Number(value);
      if (action === 'setHeight' && px > 0) setHeight(px);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  if (!JOTFORM_ID) return <YouthSignupForm />;

  return (
    <iframe
      ref={ref}
      src={`https://form.jotform.com/${JOTFORM_ID}`}
      title="Sign Up for Youth Connect Updates"
      style={{ width: '100%', height, border: 0, display: 'block', borderRadius: 'var(--radius-lg)', background: 'var(--white)' }}
    />
  );
}
