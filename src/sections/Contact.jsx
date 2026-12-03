
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import "./Contact.css";

const Contact = () => {
  const email = "your.email@example.com";

  return (
    <footer className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-main"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="contact-eyebrow">
            HAVE A PROJECT IN MIND?
          </span>

          <h2>
            Let's Work
            <br />
            Together<span>.</span>
          </h2>

          <p>
            Have an idea or a project you'd like to bring to life?
            Let's connect and create something meaningful together.
          </p>

          <a
            href={`mailto:${email}?subject=Let's%20Work%20Together`}
            className="contact-book-button"
          >
            <Mail size={19} />
            Let's Talk
            <ArrowUpRight size={20} />
          </a>
        </motion.div>

        <div className="contact-divider" />

        <motion.div
          className="contact-email-row"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="contact-label">GET IN TOUCH</span>
            <h3>Have a project? Say hello.</h3>
          </div>

          <a href={`mailto:${email}`} className="contact-email">
            {email}
            <ArrowUpRight size={20} />
          </a>
        </motion.div>

        <div className="contact-divider" />

        <div className="contact-footer-grid">

          <div className="contact-brand">
            <h3>Let's create something great.</h3>
            <p>Designed with creativity. Built with purpose.</p>
          </div>

          <div className="contact-links">
            <h4>Useful Links</h4>
            <a href="/#home">Home</a>
            <a href="/#about">About</a>
            <a href="/#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="contact-links">
            <h4>Social</h4>
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={15} />
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={15} />
            </a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer">
              Instagram <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="contact-links">
            <h4>More</h4>
            <a href={`mailto:${email}`}>Email Me</a>
            <a href="/#projects">My Work</a>
          </div>

        </div>

        <div className="contact-bottom">
          <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
          <p>Designed & Developed with care.</p>
          <a href="#home">Back to Top ↑</a>
        </div>

      </div>
    </footer>
  );
};

export default Contact;
