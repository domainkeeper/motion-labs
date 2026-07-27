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

  const introCompleteRef = useRef(false);

  useEffect(() => {
    /* =========================
       LENIS
    ========================= */

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      smoothTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    let rafId;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);


    /* =========================
       OPENING REVEAL
    ========================= */

    const revealTween = gsap.fromTo(
      ".reveal-panel",

      {
        clipPath:
          "polygon(100% 100%, 100% 100%, 100% 100%)",
      },

      {
        clipPath:
          "polygon(-400% 100%, 100% -400%, 100% 100%)",

        ease: "none",

        scrollTrigger: {
          trigger: ".reveal-wrap",

          start: "top top",

          /*
            Small scroll budget.

            We don't want the opening consuming
            a massive amount of document scroll.
          */
          end: "+=55%",

          /*
            Still gives the diagonal movement
            some smoothness/weight.
          */
          scrub: 1,

          pin: true,
          anticipatePin: 1,

          onLeave: (self) => {
            if (introCompleteRef.current) return;

            introCompleteRef.current = true;


            /* =========================
               PERMANENTLY OPEN PANEL
            ========================= */

            gsap.set(".reveal-panel", {
              clipPath:
                "polygon(-400% 100%, 100% -400%, 100% 100%)",
            });


            /* =========================
               INTRO IS NOW DEAD
            ========================= */

            setIntroComplete(true);


            /*
              Disable instead of killing it
              in the middle of its pin lifecycle.
            */

            self.disable(false);


            /*
              Wait for React to:
              
              1. remove Loader
              2. add reveal-complete
              3. activate Chapter1
              
              THEN recalculate everything.
            */

            requestAnimationFrame(() => {

              requestAnimationFrame(() => {
                ScrollTrigger.refresh();
              });

            });
          },
        },
      }
    );


    ScrollTrigger.refresh();


    /* =========================
       CLEANUP
    ========================= */

    return () => {
      cancelAnimationFrame(rafId);

      revealTween.scrollTrigger?.kill();
      revealTween.kill();

      lenis.destroy();
    };

  }, []);


  return (
    <>
      <Nav show={introComplete} />


      {/* =========================
          OPENING
      ========================= */}

      <section
        className={`reveal-wrap ${
          introComplete ? "reveal-complete" : ""
        }`}
      >

        {!introComplete && <Loader />}

        <div className="reveal-panel" />

      </section>


      {/* =========================
          STORY
      ========================= */}

      <main className="story">

        <Chapter1
          introComplete={introComplete}
        />

        <Chapter2 />

        <Chapter3 />

        <Chapter4 />

        <Chapter5 />

      </main>
    </>
  );
}