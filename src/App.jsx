import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import Loader from "./components/Loader";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";
import Nav from "./components/Nav";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const introCompleteRef = useRef(introComplete);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      smoothTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    if (!introCompleteRef.current) {
      const revealTween = gsap.fromTo(
        ".section-reveal",
        {
          clipPath: "polygon(100% 100%, 100% 100%, 100% 100%)",
        },
        {
          clipPath: "polygon(-400% 100%, 100% -400%, 100% 100%)",
          ease: "none",
          scrollTrigger: {
            trigger: ".reveal-wrap",
            start: "top top",
            end: "+=280%",
            scrub: true,
            pin: true,
            anticipatePin: 1,
            onLeave: () => {
              introCompleteRef.current = true;
              setIntroComplete(true);
            },
          },
        }
      );

      const contentTween = gsap.fromTo(
        ".reveal-content",
        {
          opacity: 0,
          y: 28,
        },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".reveal-wrap",
            start: "top top+=45%",
            end: "top top+=150%",
            scrub: true,
          },
        }
      );

      ScrollTrigger.refresh();

      return () => {
        revealTween.scrollTrigger?.kill();
        contentTween.scrollTrigger?.kill();
        revealTween.kill();
        contentTween.kill();
        lenis.destroy();
      };
    }

    ScrollTrigger.refresh();

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <><Nav show={introComplete} />
      <section className={`reveal-wrap ${introComplete ? "intro-complete" : ""}`}>
        <Loader />

        <section className="section-reveal">
          <div className="reveal-content">
            <span className="section-label">01</span>
            <h2>Motion that feels alive.</h2>
            <p>
              The next section reveals diagonally from the bottom-right as you
              scroll.
            </p>
          </div>
        </section>
      </section>


      <main className="dummy-sections">
        <section className="dummy-section section-light">
          <span className="section-label">02</span>
          <h2>Clean transitions, bold rhythm.</h2>
          <p>
            Keep scrolling to feel how Lenis moves through full-screen blocks.
          </p>
        </section>

        <section className="dummy-section section-red">
          <span className="section-label">03</span>
          <h2>Build the real content here.</h2>
          <p>
            Swap these sections later with your portfolio, services, or hero flow.
          </p>
        </section>
      </main>
    </>
  );
}
