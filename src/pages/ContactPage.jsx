import { useState } from 'react';
import Seo from '../components/Seo';

const INITIAL_FORM = {
  name: '',
  businessType: '',
  phone: '',
  email: '',
  projectDetails: '',
};

function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const buildEmailBody = () =>
    [
      `Name: ${formData.name}`,
      `Business Type: ${formData.businessType}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      '',
      'Project Details:',
      formData.projectDetails,
    ].join('\n');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: 'idle', message: '' });

    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    const emailBody = buildEmailBody();

    if (!web3FormsKey) {
      const subject = encodeURIComponent(`New Website Enquiry from ${formData.name}`);
      const body = encodeURIComponent(emailBody);
      window.location.href = `mailto:dhirendra9032@gmail.com?subject=${subject}&body=${body}`;
      setStatus({
        type: 'info',
        message:
          'Your email app was opened. You can also set VITE_WEB3FORMS_ACCESS_KEY for direct form submissions.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `Portfolio Enquiry - ${formData.businessType}`,
          from_name: formData.name,
          email: formData.email,
          replyto: formData.email,
          message: emailBody,
          botcheck: '',
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send your request right now.');
      }

      setStatus({
        type: 'success',
        message: 'Thanks! Your message has been sent. I will get back to you within 24 hours.',
      });
      setFormData(INITIAL_FORM);
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error.message ||
          'Something went wrong while sending your request. Please email me directly at dhirendra9032@gmail.com.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="container page-section reveal">
      <Seo
        title="Contact"
        description="Contact Dhirendra Kumar to build your business website. Share your project requirements and receive a response within 24 hours."
      />

      <div className="contact-intro">
        <p className="eyebrow">Contact</p>
        <h1>Let’s Build Your Next Website</h1>
        <p className="section-copy">
          Share your business idea and I will suggest the best website approach for growth and
          conversion.
        </p>
      </div>

      <div className="contact-board">
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <label>
            Name
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              autoComplete="name"
              value={formData.name}
              onChange={handleFieldChange}
              required
            />
          </label>

          <label>
            Business Type
            <input
              type="text"
              name="businessType"
              placeholder="Shop, Salon, School, Clinic..."
              value={formData.businessType}
              onChange={handleFieldChange}
              required
            />
          </label>

          <label>
            Phone
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              autoComplete="tel"
              value={formData.phone}
              onChange={handleFieldChange}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              value={formData.email}
              onChange={handleFieldChange}
              required
            />
          </label>

          <label>
            Project Details
            <textarea
              rows="5"
              name="projectDetails"
              placeholder="Tell me what kind of website you need"
              value={formData.projectDetails}
              onChange={handleFieldChange}
              required
            />
          </label>

          <button className="primary-btn" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Request'}
          </button>

          {status.type !== 'idle' && (
            <p className={`form-status ${status.type}`} role="status" aria-live="polite">
              {status.message}
            </p>
          )}
        </form>

        <aside className="contact-panel">
          <h3>Direct Contact</h3>
          <p className="muted">
            Email:{' '}
            <a href="mailto:dhirendra9032@gmail.com" className="inline-link">
              dhirendra9032@gmail.com
            </a>
          </p>
          <p className="muted">
            Phone:{' '}
            <a href="tel:+918604390422" className="inline-link">
              +91 86043 90422
            </a>
          </p>
          <p className="muted">
            LinkedIn:{' '}
            <a
              href="https://www.linkedin.com/in/dhirendrakumar95"
              target="_blank"
              rel="noreferrer"
              className="inline-link"
            >
              linkedin.com/in/dhirendrakumar95
            </a>
          </p>
          <p className="muted">Location: Lucknow, Uttar Pradesh</p>

          <div className="note-box">
            <p>Typical response time: within 24 hours.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default ContactPage;
