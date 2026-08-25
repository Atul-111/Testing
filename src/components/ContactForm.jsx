import LoadingSpinner from './LoadingSpinner';
import Tooltip from './Tooltip';

export default function ContactForm({ form, loading, status, onChange, onSubmit }) {
  return (
    <section id="contact" className="section contact animate contact-section">
      <h2 className="gradient-text">Contact Us</h2>
      <form onSubmit={onSubmit} className="contact-form bounce-in">
        <Tooltip content="Enter your full name" position="top">
          <label>
            Name
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={onChange}
              required
              className="form-input"
            />
          </label>
        </Tooltip>

        <Tooltip content="We'll use this to get back to you" position="top">
          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              required
              className="form-input"
            />
          </label>
        </Tooltip>

        <Tooltip content="Brief description of your inquiry" position="top">
          <label>
            Subject
            <input
              name="subject"
              type="text"
              value={form.subject}
              onChange={onChange}
              required
              className="form-input"
            />
          </label>
        </Tooltip>

        <Tooltip content="Tell us more about your project" position="top">
          <label>
            Message
            <textarea
              name="message"
              rows="6"
              value={form.message}
              onChange={onChange}
              required
              className="form-textarea"
            />
          </label>
        </Tooltip>

        <button type="submit" disabled={loading} className="submit-btn liquid-btn magnetic">
          {loading ? (
            <>
              <LoadingSpinner size="small" />
              Sending...
            </>
          ) : (
            'Send Message'
          )}
        </button>

        {status && (
          <p className={`form-status ${status.includes('success') ? 'success checkmark' : 'error shake'}`}>
            {status}
          </p>
        )}
      </form>
    </section>
  );
}
