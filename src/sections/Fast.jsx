import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Fast.scss";

gsap.registerPlugin(ScrollTrigger);

const Fast = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const featuresRef = useRef(null);
  const cardsRef = useRef(null);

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
    .fromTo(featuresRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    )
    .fromTo(cardsRef.current.children,
      { opacity: 0, y: 40, scale: 0.9 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        duration: 0.6, 
        ease: "back.out(1.7)",
        stagger: 0.2
      },
      "-=0.4"
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="fast-section">
      <div className="container">
        <div ref={titleRef} className="section-header">
          <h2>The <span className="highlight">f</span><span className="highlight">a</span><span className="highlight">s</span><span className="highlight">t</span> way to do things online</h2>
        </div>
        
        <div ref={featuresRef} className="features-intro">
          <p>Chrome is built for performance. Optimize your experience with features like Energy Saver and Memory Saver.</p>
        </div>

        <div ref={cardsRef} className="feature-cards">
          <div className="feature-card">
            <div className="card-icon">⚡</div>
            <h3>Prioritise performance</h3>
            <p>Chrome is built for performance. Optimise your experience with features like Energy Saver and Memory Saver.</p>
          </div>

          <div className="feature-card">
            <div className="card-icon">📑</div>
            <h3>Stay on top of tabs</h3>
            <p>Chrome has tools to help you manage the tabs you're not quite ready to close. Group, label, and colour-code your tabs to stay organised and work faster.</p>
          </div>

          <div className="feature-card">
            <div className="card-icon">📱</div>
            <h3>Optimised for your device</h3>
            <p>Chrome is built to work with your device across platforms. That means a smooth experience on whatever you're working with.</p>
          </div>

          <div className="feature-card">
            <div className="card-icon">🔄</div>
            <h3>Automatic updates</h3>
            <p>There's a new Chrome update every four weeks, making it easy to have the newest features and a faster, safer browser.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fast;
