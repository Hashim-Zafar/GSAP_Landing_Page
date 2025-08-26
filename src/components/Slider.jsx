import { useState } from "react";
import { sliderLists } from "../constants";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function Slider() {
  const arrLength = sliderLists.length;
  const [curslide, SetCurSlide] = useState(0);

  useGSAP(() => {
    gsap.fromTo(
      ".drink-image img",
      {
        xPercent: -100,
        opacity: 0,
      },
      {
        xPercent: 0,
        opacity: 1,
        duration: 1,
        ease: "power1.inOut",
      }
    );

    gsap.fromTo(
      ".drink-description",
      {
        yPercent: 100,
      },
      {
        yPercent: 0,
        duration: 0.5,
        ease: "power1.inOut",
      }
    );

    gsap.fromTo(
      ".drink-name h3",
      {
        opacity: 0,
      },
      {
        opacity: 1,

        duration: 1,
        ease: "power1.inOut",
      }
    );
  }, [curslide]);

  const gotoSlide = (index) => {
    const newIndex = (index + arrLength) % arrLength;
    SetCurSlide(newIndex);
  };

  const getCocktailAt = (indexOffset) => {
    return sliderLists[(curslide + indexOffset + arrLength) % arrLength];
  };

  const prevCocktail = getCocktailAt(-1);
  const nextCocktail = getCocktailAt(1);
  return (
    <section id="slider">
      {/* Nav for Menu */}
      <nav className="menu-nav">
        {sliderLists.map((drink, index) => {
          const isActive = index === curslide;
          return (
            <button
              className={
                isActive
                  ? "text-white border-white nav-btn"
                  : "text-white/50 border-white/50 nav-btn"
              }
              onClick={() => gotoSlide(index)}
              key={index}
            >
              {drink.name}
            </button>
          );
        })}
      </nav>

      {/* Left arrow of slider */}

      <div className="absolute top-[60%] left-0 md:left-30 md:top-[40%]">
        <p className="hidden md:block font-modern-negra md:text-white text-3xl">
          {prevCocktail.name.replace(" ", "\n")}
        </p>
        <button
          className="cursor-pointer"
          onClick={() => gotoSlide(curslide - 1)}
        >
          <img src="images/right-arrow.png" alt="leftArrow" />
        </button>
      </div>

      {/* right arrow of slider */}
      <div className="absolute top-[60%] right-0 md:right-30 md:top-[40%]">
        <p className="hidden md:block font-modern-negra md:text-white text-3xl">
          {nextCocktail.name}
        </p>
        <button
          className="cursor-pointer"
          onClick={() => gotoSlide(curslide + 1)}
        >
          <img src="images/left-arrow.png" alt="leftArrow" />
        </button>
      </div>

      {/* Drink Image */}
      <div className="drink-image">
        <img
          className="h-[60vh] object-contain"
          src={sliderLists[curslide].image}
          alt="image"
        />
      </div>

      {/* Drink name */}
      <div className="drink-name">
        <p>Recipes for:</p>
        <h3>{sliderLists[curslide].name}</h3>
      </div>

      {/* Description of the drink */}
      <div className="drink-description">
        <h3>{sliderLists[curslide].title}</h3>
        <p>{sliderLists[curslide].description}</p>
      </div>
    </section>
  );
}

export default Slider;
