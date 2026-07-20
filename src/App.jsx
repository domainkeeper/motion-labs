import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import Loader from "./components/Loader";
import Nav from "./components/Nav";

import Chapter1 from "./components/sections/Chapter1";
import Chapter2 from "./components/sections/Chapter2";
import Chapter3 from "./components/sections/Chapter3";
import Chapter4 from "./components/sections/Chapter4";
import Chapter5 from "./components/sections/Chapter5";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./App.css";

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
    <>
    <Nav show={introComplete} />

      <section className={`reveal-wrap ${introComplete ? "intro-complete" : ""}`}>
          <Loader />

          <Chapter1 introComplete={introComplete} />
      </section>

      <main>

          <Chapter2 />

          <Chapter3 />

          <Chapter4 />

          <Chapter5 />

      </main>
    </>
  );
}
