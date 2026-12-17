import { useState } from 'react';
import { SectionHeading, SocialLinks } from './Section';
import Icon from './Icon';
import { FIELD_LIMIT, normalizeContact, validateContact } from '../contactValidation';

const initialFormData = { name: '', email: '', subject: '', message: '' };

const fields = [
  { name: 'name', label: 'Your Name', placeholder: 'Kesava', autoComplete: 'name' },
  { name: 'email', label: 'Your Email', placeholder: 'you@example.com', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', placeholder: 'Project inquiry, collaboration, or opportunity' },
  { name: 'message', label: 'Your Message', placeholder: 'Tell me about your project or opportunity...', rows: 4 },
];

function ContactForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formStatus, setFormStatus] = useState('idle');
  const [formMessage, setFormMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formStatus !== 'idle') {
      setFormStatus('idle');
      setFormMessage('');
    }
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formStatus === 'loading') return;

    const data = normalizeContact(formData);
    const errors = validateContact(data);
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setFormStatus('error');
      e.currentTarget.elements.namedItem(Object.keys(errors)[0]).focus();
      setFormMessage('Please fix the highlighted fields and try again.');
      return;
    }

    setFormStatus('loading');
    setFormMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000)
      });

      const result = await response.json().catch(() => null);

      if (response.status === 503 || response.status === 404) {
        throw new Error('The contact form is temporarily unavailable. Please use the email link above.');
      }
      if (!response.ok || !result?.success) {
        throw new Error(result?.error || 'Failed to send your message. Please try again.');
      }

      setFormData(initialFormData);
      setFieldErrors({});
      setFormStatus('success');
      setFormMessage('Your message has been sent. I will get back to you soon!');
    } catch (error) {
      setFormStatus('error');
      setFormMessage(error.name === 'TimeoutError'
        ? 'The request timed out. Please try again or send an email.'
        : error.message || 'Failed to send your message. Please try again.');
    }
  };

  const handleClear = () => {
    setFormData(initialFormData);
    setFieldErrors({});
    setFormStatus('idle');
    setFormMessage('');
  };

  const sending = formStatus === 'loading';
  const failed = formStatus === 'error';
  return (
    <form className="contact-form" method="post" action="/api/contact" aria-labelledby="form-title" onSubmit={handleSubmit} noValidate>
      <h3 id="form-title">Send Me a Message</h3>
      {fields.map(({ name, label, ...props }) => {
        const Field = name === 'message' ? 'textarea' : 'input';
        const error = fieldErrors[name];
        const hint = name === 'message' ? 'message-count' : name === 'subject' ? 'subject-hint' : undefined;
        return (
          <div className="form-field" key={name}>
            <div className="field-heading">
              <label htmlFor={name}>{label}</label>
              {name === 'message' && (
                <span id="message-count">{formData.message.length} / {FIELD_LIMIT}<span className="sr-only"> characters</span></span>
              )}
            </div>
            <Field {...props} id={name} name={name} required readOnly={sending}
              value={formData[name]} onChange={handleChange}
              aria-invalid={!!error}
              aria-describedby={error ? name + '-error' : hint} />
            {name === 'subject' && !error && <p id="subject-hint">{props.placeholder}</p>}
            {error && <p className="field-error" id={name + '-error'}>{error}</p>}
          </div>
        );
      })}
      {formMessage && (
        <p className="form-notice" role={failed ? 'alert' : 'status'}>
          <Icon name={failed ? 'triangle-exclamation' : 'circle-check'} size={17} />
          {formMessage}
        </p>
      )}
      <div className="form-actions">
        <button type="submit" disabled={sending} className="intro-button primary">
          {sending ? 'Sending...' : 'Send Message'}
          {sending ? <span className="animate-spin"><Icon name="spinner" size={17} /></span> : <Icon name="send" size={17} />}
        </button>
        <button type="button" disabled={sending} className="intro-button" onClick={handleClear}>Clear</button>
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="page-width chapter contact-layout">
      <div className="contact-intro">
        <SectionHeading number="05" label="Contact">
          Let's build something <em>amazing together.</em>
        </SectionHeading>
        <p>I'm available for internships, freelance projects, and collaborations. Whether it's AI, data analytics, or frontend development—let's connect and create something impactful.</p>
        <address>
          <a href="mailto:kantipudikesavasaiveerendra@gmail.com">
            <Icon name="mail" /><>kantipudikesavasaiveerendra<wbr />@gmail.com <Icon name="external" size={12} /></>
          </a>
          <p><Icon name="pin" />Rajahmundry, Andhra Pradesh, India</p>
        </address>
        <SocialLinks />
      </div>
      <ContactForm />
    </section>
  );
}
