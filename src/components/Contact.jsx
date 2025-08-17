import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <h2>Contact</h2>
      </div>

      <div className="contact-items">
        {/* Phone */}
        <div className="contact-item">
          <a href="tel:077 966 2811" className="contact-icon-link" >
            <svg className="contact-icon" viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">
              <path fill="#ff9800" d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.24 1.01l-2.21 2.21z"/>
            </svg>
          </a>
          <div className="contact-text">
            <h4>Phone</h4>
            <p>Call or WhatsApp: <a href="tel:077 966 2811">077 966 2811</a></p>
          </div>
        </div>

        {/* Email */}
        <div className="contact-item">
          <a href="mailto:chamodasadeepani@gmail.com" className="contact-icon-link" aria-label="Email me">
            <svg className="contact-icon" viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">
              <path fill="#ff9800" d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
          </a>
          <div className="contact-text">
            <h4>Email</h4>
            <p>Send a message: <a href="mailto:chamodasadeepani@gmail.com">chamodasadeepani@gmail.com</a></p>
          </div>
        </div>

        {/* LinkedIn */}
        <div className="contact-item">
          <a href="https://acesse.one/yotSC" className="contact-icon-link" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg className="contact-icon" viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">
              <path fill="#0A66C2" d="M4.98 3.5C4.98 4.61 4.08 5.5 2.97 5.5 1.86 5.5 1 4.61 1 3.5 1 2.39 1.86 1.5 2.97 1.5 4.08 1.5 4.98 2.39 4.98 3.5zM.5 8h4.95V24H.5zM9.5 8h4.75v2.2h.07c.66-1.25 2.3-2.57 4.74-2.57 5.07 0 6 3.34 6 7.67V24h-4.95v-6.32c0-1.51-.03-3.45-2.1-3.45-2.1 0-2.42 1.64-2.42 3.35V24H9.5z"/>
            </svg>
          </a>
          <div className="contact-text">
            <h4>LinkedIn</h4>
            <p>View my profile: <a href="https://acesse.one/yotSC" target="_blank" rel="noopener noreferrer">https://acesse.one/yotSC</a></p>
          </div>
        </div>

        {/* GitHub */}
        <div className="contact-item">
          <a href="https://github.com/sadeepani" className="contact-icon-link" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg className="contact-icon" viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">
              <path fill="#333" d="M12 .5C5.73.5.9 5.33.9 11.6c0 4.69 3.03 8.67 7.24 10.07.53.1.72-.23.72-.51 0-.25-.01-.91-.02-1.79-2.95.64-3.57-1.42-3.57-1.42-.48-1.21-1.17-1.53-1.17-1.53-.96-.66.07-.64.07-.64 1.06.08 1.61 1.09 1.61 1.09.94 1.61 2.47 1.15 3.07.88.09-.68.37-1.15.67-1.41-2.36-.27-4.84-1.18-4.84-5.26 0-1.16.41-2.1 1.09-2.84-.11-.27-.47-1.36.1-2.85 0 0 .89-.29 2.92 1.09a10.1 10.1 0 015.32 0c2.03-1.38 2.92-1.09 2.92-1.09.57 1.49.21 2.58.1 2.85.68.74 1.09 1.68 1.09 2.84 0 4.09-2.49 4.99-4.86 5.25.38.33.72.97.72 1.95 0 1.41-.01 2.55-.01 2.9 0 .28.19.62.73.51 4.21-1.4 7.24-5.38 7.24-10.07C23.1 5.33 18.27.5 12 .5z"/>
            </svg>
          </a>
          <div className="contact-text">
            <h4>GitHub</h4>
            <p>See my repos: <a href="https://github.com/sadeepani" target="_blank" rel="noopener noreferrer">https://github.com/sadeepani</a></p>
          </div>
        </div>
      </div>
    </section>
  );
}