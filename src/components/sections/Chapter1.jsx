import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Chapter1.css";

gsap.registerPlugin(ScrollTrigger);

export default function Chapter1({ introComplete }) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (!introComplete) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(sectionRef);

      /* =========================
         INITIAL STATES
      ========================= */

      gsap.set(q(".chapter1-kicker span"), {
        opacity: 0,
        y: 25,
      });

      gsap.set(q(".chapter1-title span"), {
        opacity: 0,
        y: 80,
      });

      gsap.set(q(".chapter1-description"), {
        opacity: 0,
        y: 25,
      });

      // Orange
      gsap.set(q(".shape-left"), {
        opacity: 0,
        xPercent: 160,
        rotation: 18,
      });

      // Yellow
      gsap.set(q(".shape-center"), {
        opacity: 0,
        xPercent: 160,
        scale: 0.7,
      });

      // Blue
      gsap.set(q(".shape-right"), {
        opacity: 0,
        yPercent: 160,
        rotation: -25,
      });


      /* =========================
         MASTER SCROLL TIMELINE
      ========================= */

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,

          start: "top top",

          /*
            Large scroll budget =
            slow deliberate construction.
          */
          end: "+=500%",

          scrub: 1.5,

          /*
            Entire composition remains
            fixed while it is constructed.
          */
          pin: true,
          pinSpacing: true,

          anticipatePin: 1,
        },
      });


      /* =========================
         CHAPTER
      ========================= */

      tl.to(q(".chapter1-kicker span:first-child"), {
        opacity: 1,
        y: 0,

        duration: 1.2,
        ease: "power3.out",
      })


      /* =========================
         01
      ========================= */

      .to(q(".chapter1-kicker span:last-child"), {
        opacity: 1,
        y: 0,

        duration: 1,
        ease: "power3.out",
      })


      /* =========================
         MOTION
      ========================= */

      .to(q(".chapter1-title span:nth-child(1)"), {
        opacity: 1,
        y: 0,

        duration: 1.8,
        ease: "power3.out",
      })


      /* =========================
         ORANGE
      ========================= */

      .to(q(".shape-left"), {
        opacity: 1,
        xPercent: 0,
        rotation: 7,

        duration: 2.2,
        ease: "power3.out",
      })


      /* =========================
         THAT FEELS
      ========================= */

      .to(q(".chapter1-title span:nth-child(2)"), {
        opacity: 1,
        y: 0,

        duration: 1.8,
        ease: "power3.out",
      })


      /* =========================
         YELLOW
      ========================= */

      .to(q(".shape-center"), {
        opacity: 1,
        xPercent: 0,
        scale: 1,

        duration: 2.2,
        ease: "power3.out",
      })


      /* =========================
         ALIVE
      ========================= */

      .to(q(".chapter1-title span:nth-child(3)"), {
        opacity: 1,
        y: 0,

        duration: 1.8,
        ease: "power3.out",
      })


      /* =========================
         BLUE
      ========================= */

      .to(q(".shape-right"), {
        opacity: 1,
        yPercent: 0,
        rotation: -12,

        duration: 2.2,
        ease: "power3.out",
      })


      /* =========================
         DESCRIPTION
      ========================= */

      .to(q(".chapter1-description"), {
        opacity: 0.65,
        y: 0,

        duration: 1.5,
        ease: "power2.out",
      });

      /*
        NO final empty tween.

        Once description finishes,
        Chapter 1 releases immediately.
      */

    }, sectionRef);


    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });


    return () => {
      ctx.revert();
    };

  }, [introComplete]);


  return (
    <section
      ref={sectionRef}
      id="chapter-1"
      className="chapter-1"
    >

      <div className="chapter1-scene">

        {/* CHAPTER */}

        <div className="chapter1-kicker">
          <span>CHAPTER</span>
          <span>01</span>
        </div>


        {/* SHAPES */}

        <div className="chapter1-visual">

          <div className="chapter1-shape shape-left" />

          <div className="chapter1-shape shape-center" />

          <div className="chapter1-shape shape-right" />

        </div>


        {/* COPY */}

        <div className="chapter1-copy">

          <h1 className="chapter1-title">
            <span>Motion</span>
            <span>that feels</span>
            <span>alive.</span>
          </h1>


          <p className="chapter1-description">
            Design should not simply appear.
            <br />
            It should move with intention.
          </p>

        </div>

      </div>

    </section>
  );
}