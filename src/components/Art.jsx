import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { goodList } from "../constants";
import { featureList } from "../constants";
import { useMediaQuery } from "react-responsive";
function Art() {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const start = isMobile ? "top 20%" : "top top";
  useGSAP(() => {
    const maskedTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#art",
        start: start,
        end: "bottom center",
        scrub: 1.5,
        pin: true,
      },
    });
    maskedTimeline
      .to(".will-fade", {
        opacity: 0,
        duration: 1,
        ease: "power1.inOut",
        stagger: 0.2,
      })
      .to(".masked-img", {
        scale: 1.3,
        css: {
          maskPosition: "center",
          maskSize: "400%",
        },
        duration: 1,
        ease: "power1.inOut",
        borderRadius: "2rem",
      })
      .to("#masked-content", {
        opacity: 1,
        stagger: 0.2,
        ease: "power1.inOut",
      });
  });

  return (
    <div id="art">
      <div className="mx-auto container h-full pt-20">
        <h2 className="headline">The Art</h2>

        <div className="content">
          <ul className="space-y-4 will-fade">
            {goodList.map((feature, index) => (
              <li key={index} className="flex items-center gap-2">
                <img src="images/check.png" alt="check" />
                <p className="md:w-fit w-60">{feature}</p>
              </li>
            ))}
          </ul>

          <div className="cocktail-img">
            <img
              className=" abs-center masked-img size-full object-contain"
              src="images/under-img.jpg"
              alt="UnderImg"
            />
          </div>

          <ul className="space-y-4 will-fade">
            {featureList.map((feature, index) => (
              <li key={index} className="flex items-center gap-2">
                <img src="images/check.png" alt="check" />
                <p className="md:w-fit w-60">{feature}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="masked-container">
          <h2 className="will-fade">Sip - Worthy Perfection</h2>
          <div id="masked-content">
            <h3>Made with Craft , Poured with passion</h3>
            <p>
              This isn’t just a drink. It’s a carefully crafted moment made just
              for you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Art;
