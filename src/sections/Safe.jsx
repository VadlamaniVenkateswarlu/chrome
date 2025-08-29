import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Safe.scss";

gsap.registerPlugin(ScrollTrigger);

const Safe = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const introRef = useRef(null);
  const featuresRef = useRef(null);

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
    .fromTo(introRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    )
    .fromTo(featuresRef.current.children,
      { opacity: 0, x: -50 },
      { 
        opacity: 1, 
        x: 0, 
        duration: 0.8, 
        ease: "power3.out",
        stagger: 0.3
      },
      "-=0.4"
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="safe-section">
      <div className="container">
        <div ref={titleRef} className="section-header">
          <h2>Stay <span className="highlight">s</span><span className="highlight">a</span><span className="highlight">f</span><span className="highlight">e</span> while you browse</h2>
        </div>
        
        <div ref={introRef} className="section-intro">
          <p>Chrome has built-in protections to help keep you safe and secure on the web.</p>
        </div>

        <div ref={featuresRef} className="security-features">
          <div className="security-feature">
            <div className="feature-icon">🔒</div>
            <div className="feature-content">
              <h3>PASSWORD MANAGER</h3>
              <h4>Use strong passwords on every site.</h4>
              <p>Chrome has Google Password Manager built in, which makes it simple to save, manage and protect your passwords online. It also helps you create stronger passwords for every account you use.</p>
            </div>
          </div>

          <div className="security-feature">
            <div className="feature-icon">🛡️</div>
            <div className="feature-content">
              <h3>ENHANCED SAFE BROWSING</h3>
              <h4>Get alerts about risky sites.</h4>
              <p>Chrome's Enhanced Safe Browsing helps protect you against dangerous websites, downloads, and extensions. When it detects something suspicious, Chrome will help you fix it.</p>
            </div>
          </div>

          <div className="security-feature">
            <div className="feature-icon">🔍</div>
            <div className="feature-content">
              <h3>PRIVACY GUIDE</h3>
              <h4>Keep your privacy under your control with easy-to-use settings.</h4>
              <p>Chrome makes it easy to understand exactly what you're sharing online and who you're sharing it with. Simply use the Privacy Guide, a step-by-step tour of your privacy settings.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Safe;
