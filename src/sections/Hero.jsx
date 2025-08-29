// src/sections/Hero.jsx
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import "./Hero.scss";

const Hero = () => {
  const textRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );
  }, []);

  return (
    <section className="hero">
      <h1 ref={textRef}>The browser built to be <span>fast</span>, <span>safe</span>, <span>yours</span>.</h1>
      <button>Get Chrome</button>
    </section>
  );
};

export default Hero;

