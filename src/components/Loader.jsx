import { useEffect, useState } from "react";
import { gsap } from "gsap";
import "@fontsource/inter/700.css";
import "@fontsource/bebas-neue";
import "./Loader.css";

export default function Loader() {
  const [count, setCount] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const obj = { value: 0 };

    const timer = setTimeout(() => {
      gsap.to(obj, {
        value: 100,
        duration: 5,
        ease: "power2.out",

        onUpdate: () => {
          setCount(Math.floor(obj.value));
        },

        onComplete: () => {
          gsap.to(".counter", {
            scale: 1,
            duration: 0.2,
            yoyo: true,
            repeat: 1,
            onComplete: () => {
              setFinished(true);
            },
          });
        },
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="loader">
      <div className="loader-brand">
        <span className="brand-index">ML / 2026</span>
  <span className="brand-line"></span>
  <span className="brand-text">
    <span>MOTION</span>
    <span>LABS</span>
  </span>
  <span className="brand-line"></span>
</div>

      <div className="loader-grid-lines">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="loader-corners">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="loader-marks">
        <span className="mark mark-1"></span>
        <span className="mark mark-2"></span>
        <span className="mark mark-3"></span>
        <span className="mark mark-4"></span>
        <span className="mark mark-5"></span>
      </div>
      <div className="loader-content">
        <h1 className="counter">{count}</h1>
        <p className="loader-status">LOADING EXPERIENCE</p>
        <div className="progress">
          <div
            className="progress-fill"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>

      {finished && (
        <div className="scroll-indicator" aria-label="Scroll down">
          <span className="scroll-line"></span>
          <span className="scroll-dot"></span>
          <span className="scroll-arrow-head"></span>
        </div>
      )}
    </section>
  );
}
