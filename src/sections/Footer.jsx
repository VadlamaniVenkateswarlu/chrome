import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Footer.scss";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const buttonsRef = useRef(null);
  const linksRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    )
    .fromTo(buttonsRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    )
    .fromTo(linksRef.current.children,
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6, 
        ease: "power3.out",
        stagger: 0.1
      },
      "-=0.4"
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <footer ref={sectionRef} className="footer-section">
      <div className="container">
        <div ref={titleRef} className="footer-header">
          <h2>Take your browser with you</h2>
          <p>Download Chrome on your mobile device or tablet and sign into your account for the same browser experience, everywhere.</p>
        </div>
        
        <div ref={buttonsRef} className="download-buttons">
          <button className="download-btn primary">
            <span className="btn-icon">💻</span>
            <div className="btn-content">
              <span className="btn-title">Get Chrome</span>
              <span className="btn-subtitle">Download for desktop</span>
            </div>
          </button>
          
          <button className="download-btn secondary">
            <span className="btn-icon">📱</span>
            <div className="btn-content">
              <span className="btn-title">Get Chrome for mobile</span>
              <span className="btn-subtitle">Android & iOS</span>
            </div>
          </button>
        </div>

        <div ref={linksRef} className="footer-links">
          <div className="link-group">
            <h4>Follow us</h4>
            <div className="social-links">
              <a href="#" className="social-link">YouTube</a>
              <a href="#" className="social-link">X</a>
              <a href="#" className="social-link">Facebook</a>
              <a href="#" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">TikTok</a>
            </div>
          </div>

          <div className="link-group">
            <h4>Chrome Family</h4>
            <div className="footer-nav">
              <a href="#" className="footer-link">Other Platforms</a>
              <a href="#" className="footer-link">Chromebooks</a>
              <a href="#" className="footer-link">Chrome Web Store</a>
            </div>
          </div>

          <div className="link-group">
            <h4>Enterprise</h4>
            <div className="footer-nav">
              <a href="#" className="footer-link">Chrome Browser for Enterprise</a>
              <a href="#" className="footer-link">Chrome Devices</a>
              <a href="#" className="footer-link">ChromeOS</a>
            </div>
          </div>

          <div className="link-group">
            <h4>Support</h4>
            <div className="footer-nav">
              <a href="#" className="footer-link">Chrome Help</a>
              <a href="#" className="footer-link">Update Chrome</a>
              <a href="#" className="footer-link">Chrome Tips</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="google-brand">
            <div className="mini-logo">G</div>
            <span>Google</span>
          </div>
          <div className="legal-links">
            <a href="#" className="legal-link">Privacy and Terms</a>
            <a href="#" className="legal-link">About Google</a>
            <a href="#" className="legal-link">Google products</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
