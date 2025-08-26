import gsap from "gsap";
import { useEffect, useRef } from "react";
import SplitText from "gsap/SplitText";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, ScrollTrigger);

const Hero = ({ pricingref }) => {
  const videoRef = useRef();
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const herosplit = new SplitText("#headline", { type: "chars words" });
    const paragraphsplit = new SplitText(".sub-title", { type: "lines" });
    herosplit.chars.forEach((char) => {
      char.classList.add("text-gradient");
    });

    gsap.from(herosplit.chars, {
      duration: 1.8,
      opacity: 0,
      yPercent: 100,
      stagger: 0.06,

      ease: "expo.out",
    });
    gsap.from(paragraphsplit.lines, {
      opacity: 0,
      yPercent: 100,
      ease: "expo.out",
      delay: 1,
      duration: 1.8,
      stagger: 0.06,
    });
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#hero",
          scrub: true,
          start: "top top",
          end: "bottom top",
        },
      })
      .to(
        ".right-leaf",
        {
          y: 200,
        },
        0
      )
      .to(
        ".left-leaf",
        {
          y: -200,
        },
        0
      );

    const startValue = isMobile ? "top 50%" : "center 60%";
    const endValue = isMobile ? "120% top" : "bottom top";

    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: "video",
        start: startValue,
        end: endValue,
        scrub: true,

        pin: true,
      },
    });

    videoRef.current.onloadedmetadata = () => {
      tl.to(videoRef.current, {
        currentTime: videoRef.current.duration,
      });
    };
  }, []);

  return (
    <>
      <section id="hero" className="noisy">
        <h1 id="headline">MOJITO</h1>
        <img
          src="/images/hero-left-leaf.png"
          alt="Left leaf"
          className="left-leaf"
        />
        <img
          src="/images/hero-right-leaf.png"
          alt="Right leaf"
          className="right-leaf"
        />

        <div className="body ">
          <div className="content">
            <div className="space-y-5 md:block hidden">
              <p>Cool.Crisp.Classic</p>
              <p className="sub-title">
                Sip the Spirit <br /> of Summer
              </p>
            </div>
            <div className="view-cocktails">
              <p className="sub-title">
                Every cocktail on our menu is a blend of premium ingredients,
                creative flair, and timeless recipes — designed to delight your
                senses.
              </p>
              <a href="#">View Cocktails</a>
            </div>
          </div>
        </div>
      </section>

      <div className="video absolute inset-0">
        <video
          src="/videos/output.mp4"
          muted
          playsInline
          preload="auto"
          ref={videoRef}
        />
      </div>
    </>
  );
};

export default Hero;
