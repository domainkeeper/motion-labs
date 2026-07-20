import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import "./Chapter1.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Chapter1({ introComplete }) {

    const sectionRef = useRef(null);

    useLayoutEffect(() => {

         if (!introComplete) return;

        const ctx = gsap.context(() => {

            const q = gsap.utils.selector(sectionRef);

            gsap.set(q(".chapter-title"), {
                opacity: 0,
                y: 30,
            });

            gsap.set(q(".chapter-line"), {
                scaleX: 0,
                transformOrigin: "center",
            });

            gsap.set(q(".hero-title span"), {
                opacity: 0,
                y: 60,
            });

            gsap.set(q(".hero-content p"), {
                opacity: 0,
                y: 30,
            });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=250%",
                    scrub: 1,
                    pin: true,
                    pinSpacing: true,
                    anticipatePin: 1,
                },
            });

            tl
            .from(q(".chapter-number"), {
                opacity: 0,
                scale: 0.8,
            })

            .to(q(".chapter-line"), {
                scaleX: 1,
            }, "<")

            .to(q(".chapter-title"), {
                opacity: 1,
                y: 0,
            }, "<")

            .to({}, {
                duration: 0.5,
            })

            .to(q(".chapter-intro"), {
                opacity: 0,
                y: -80,
            })

            .to(q(".hero-title span"), {
                opacity: 1,
                y: 0,
                stagger: 0.15,
            }, "<")

            .to(q(".hero-content p"), {
                opacity: 1,
                y: 0,
            }, "<0.3");

        }, sectionRef);
        ScrollTrigger.refresh();

        return () => ctx.revert();

    }, [introComplete]);

    return (
        <section
            ref={sectionRef}
            id="chapter-1"
            className="chapter chapter-1 section-reveal"
        >

            {/* Intro Overlay */}

            <div className="chapter-intro">

                <div className="chapter-number">
                    01
                </div>

                <div className="chapter-heading">

                    <span className="chapter-line"></span>

                    <span className="chapter-title">
                        CHAPTER 1
                    </span>

                    <span className="chapter-line"></span>

                </div>

            </div>

            {/* Hero */}

            <div className="hero-content">

                <h2 className="hero-title">
                    <span>Motion</span>
                    <span>that feels</span>
                    <span>alive.</span>
                </h2>

                <p>
                    The next section reveals diagonally from the
                    bottom-right as you scroll.
                </p>

            </div>

        </section>
    );
}