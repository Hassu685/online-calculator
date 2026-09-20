'use client';

import { useRef, useState } from 'react';
import { Send } from 'lucide-react';
import Button from './Button';
import CalculatorInput, { Field } from './CalculatorInput';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact form, validated in the browser.
 * Phase 1 has no email backend: when NEXT_PUBLIC_CONTACT_EMAIL is set, submitting opens
 * a pre-filled email to that address. Otherwise the form explains it is not connected yet.
 * Replace `handleSend` with a call to a Route Handler when a mail provider is added.
 */
export default function ContactForm({ contactEmail }) {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const formRef = useRef(null);

  const set = (field) => (value) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
    setStatus(null);
  };

  function validate() {
    const next = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!EMAIL.test(values.email.trim())) next.email = 'Please enter a valid email address.';
    if (!values.subject.trim()) next.subject = 'Please enter a subject.';
    if (values.message.trim().length < 10) next.message = 'Please enter a message of at least 10 characters.';
    return next;
  }

  function handleSend() {
    if (!contactEmail) {
      setStatus({ type: 'info', text: 'The contact form is not connected yet, so your message has not been sent. Please check back soon.' });
      return;
    }
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    const href = `mailto:${contactEmail}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setStatus({ type: 'success', text: 'Your email app should open with your message ready to send. If it did not, please write to us directly.' });
  }

  function onSubmit(event) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus(null);
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus());
      return;
    }
    handleSend();
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="card contact-form form">
      <CalculatorInput id="contact-name" label="Name" inputMode="text" autoComplete="name" value={values.name} onChange={set('name')} error={errors.name} maxLength={100} />
      <CalculatorInput id="contact-email" label="Email" type="email" autoComplete="email" value={values.email} onChange={set('email')} error={errors.email} maxLength={200} />
      <CalculatorInput id="contact-subject" label="Subject" inputMode="text" value={values.subject} onChange={set('subject')} error={errors.subject} maxLength={150} />
      <Field id="contact-message" label="Message" error={errors.message}>
        {({ describedBy, invalid }) => (
          <textarea
            id="contact-message"
            className="input textarea"
            rows={6}
            value={values.message}
            maxLength={4000}
            onChange={(event) => set('message')(event.target.value)}
            aria-invalid={invalid ? 'true' : undefined}
            aria-describedby={describedBy}
          />
        )}
      </Field>
      {status && (
        <p className={`form__status form__status--${status.type}`} role="status">{status.text}</p>
      )}
      <div className="form__actions">
        <Button type="submit"><Send size={16} aria-hidden="true" /> Send message</Button>
      </div>
    </form>
  );
}
