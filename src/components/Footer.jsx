export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#technology">Technology</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Services</h3>
          <ul>
            <li><a href="#services">Web Development</a></li>
            <li><a href="#services">Mobile Apps</a></li>
            <li><a href="#services">Cloud Solutions</a></li>
            <li><a href="#services">Consulting</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Technology</h3>
          <ul>
            <li><a href="#technology">React</a></li>
            <li><a href="#technology">Java/Spring</a></li>
            <li><a href="#technology">Cloud Platforms</a></li>
            <li><a href="#technology">DevOps</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Connect</h3>
          <ul>
            <li><a href="mailto:info@bluetech.com">Email Us</a></li>
            <li><a href="#contact">Get in Touch</a></li>
            <li><a href="#">LinkedIn</a></li>
            <li><a href="#">Twitter</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 BlueTech. All rights reserved. | Crafted for modern web experiences.</p>
      </div>
    </footer>
  );
}
