import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ByGoogle.scss";

gsap.registerPlugin(ScrollTrigger);

const ByGoogle = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const introRef = useRef(null);
  const featuresRef = useRef(null);
  const logoRef = useRef(null);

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
    .fromTo(logoRef.current,
      { opacity: 0, scale: 0.5, rotation: -180 },
      { opacity: 1, scale: 1, rotation: 0, duration: 1, ease: "back.out(1.7)" },
      "-=0.4"
    )
    .fromTo(featuresRef.current.children,
      { opacity: 0, y: 40, scale: 0.9 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        duration: 0.8, 
        ease: "power3.out",
        stagger: 0.3
      },
      "-=0.6"
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="by-google-section">
      <div className="container">
        <div ref={titleRef} className="section-header">
          <h2>The browser <span className="highlight">b</span><span className="highlight">u</span><span className="highlight">i</span><span className="highlight">l</span><span className="highlight">t</span> by Google</h2>
        </div>
        
        <div ref={introRef} className="section-intro">
          <p>Powered by Google's advanced technology and AI capabilities to deliver the best browsing experience.</p>
        </div>

        <div className="content-wrapper">
          <div ref={logoRef} className="google-logo">
            <div className="logo-container">
              <div className="logo-circle">
                <span className="logo-text">G</span>
              </div>
              <div className="logo-rings">
                <div className="ring ring-1"></div>
                <div className="ring ring-2"></div>
                <div className="ring ring-3"></div>
              </div>
            </div>
          </div>

          <div ref={featuresRef} className="google-features">
            <div className="feature-item">
              <div className="feature-icon">🤖</div>
              <div className="feature-content">
                <h3>GOOGLE AI</h3>
                <h4>Access AI superpowers while you browse.</h4>
                <p>Google is integrating artificial intelligence to make our products more useful. We use AI for features like Search, Google Translate, and more, and we're innovating new technologies responsibly.</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">🔍</div>
              <div className="feature-content">
                <h3>Google Search</h3>
                <h4>The search bar you love, built right in.</h4>
                <p>Access a world of knowledge at your fingertips. Check the weather, solve math equations, and get instant search results, all contained inside your browser's address bar.</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">💼</div>
              <div className="feature-content">
                <h3>GOOGLE WORKSPACE</h3>
                <h4>Get things done, with or without Wi-Fi.</h4>
                <p>Get things done in Gmail, Google Docs, Google Slides, Google Sheets, Google Translate and Google Drive, even without an Internet connection.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ByGoogle;
