class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          background-color: #1e293b;
          color: white;
          padding: 3rem 2rem;
          margin-top: 4rem;
        }
        .footer-container {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
        }
        .footer-column h3 {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 1.25rem;
          color: #e2e8f0;
        }
        .footer-column ul {
          list-style: none;
          padding: 0;
        }
        .footer-column li {
          margin-bottom: 0.75rem;
        }
        .footer-column a {
          color: #94a3b8;
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-column a:hover {
          color: white;
        }
        .copyright {
          max-width: 1280px;
          margin: 3rem auto 0;
          padding-top: 1.5rem;
          border-top: 1px solid #334155;
          text-align: center;
          color: #94a3b8;
          font-size: 0.875rem;
        }
        @media (max-width: 640px) {
          .footer-container {
            grid-template-columns: 1fr;
          }
        }
      </style>
      <div class="footer-container">
        <div class="footer-column">
          <h3>Clone Wizard</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Our Mission</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        <div class="footer-column">
          <h3>Resources</h3>
          <ul>
            <li><a href="#">Documentation</a></li>
            <li><a href="#">Tutorials</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>
        <div class="footer-column">
          <h3>Legal</h3>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Copyright Info</a></li>
          </ul>
        </div>
        <div class="footer-column">
          <h3>Connect</h3>
          <ul>
            <li><a href="#"><i data-feather="twitter" class="mr-2"></i>Twitter</a></li>
            <li><a href="#"><i data-feather="github" class="mr-2"></i>GitHub</a></li>
            <li><a href="#"><i data-feather="linkedin" class="mr-2"></i>LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div class="copyright">
        &copy; 2023 Website Clone Wizardry. All rights reserved.
      </div>
    `;
  }
}
customElements.define('custom-footer', CustomFooter);