import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Yours.scss";

gsap.registerPlugin(ScrollTrigger);

const Yours = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const introRef = useRef(null);
  const featuresRef = useRef(null);
  const imageRef = useRef(null);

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
    .fromTo(imageRef.current,
      { opacity: 0, scale: 0.8, x: 100 },
      { opacity: 1, scale: 1, x: 0, duration: 1, ease: "back.out(1.7)" },
      "-=0.4"
    )
    .fromTo(featuresRef.current.children,
      { opacity: 0, y: 40 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        ease: "power3.out",
        stagger: 0.2
      },
      "-=0.6"
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="yours-section">
      <div className="container">
        <div ref={titleRef} className="section-header">
          <h2>Make it <span className="highlight">y</span><span className="highlight">o</span><span className="highlight">u</span><span className="highlight">r</span><span className="highlight">s</span> and take it with you</h2>
        </div>
        
        <div ref={introRef} className="section-intro">
          <p>Personalize your web browser with themes, dark mode and other options built just for you.</p>
        </div>

        <div className="content-wrapper">
          <div ref={imageRef} className="feature-image">
            <div className="image-placeholder">
              <div className="mock-browser">
                <div className="browser-header">
                  <div className="browser-controls">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className="browser-tabs">
                    <div className="tab active"></div>
                    <div className="tab"></div>
                    <div className="tab"></div>
                  </div>
                </div>
                <div className="browser-content">
                  <div className="content-grid">
                    <div className="grid-item"></div>
                    <div className="grid-item"></div>
                    <div className="grid-item"></div>
                    <div className="grid-item"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div ref={featuresRef} className="personalization-features">
            <div className="feature-item">
              <div className="feature-icon">🎨</div>
              <div className="feature-content">
                <h3>Customise your Chrome</h3>
                <p>Personalise your web browser with themes, dark mode and other options built just for you.</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">📱</div>
              <div className="feature-content">
                <h3>Browse across devices</h3>
                <p>Sign in to Chrome on any device to access your bookmarks, saved passwords and more.</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">⚡</div>
              <div className="feature-content">
                <h3>Save time with autofill</h3>
                <p>Use Chrome to save addresses, passwords and more to quickly autofill your details.</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">🔌</div>
              <div className="feature-content">
                <h3>Extend your experience</h3>
                <p>From shopping and entertainment to productivity, find extensions to improve your experience in the Chrome Web Store.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Yours;
