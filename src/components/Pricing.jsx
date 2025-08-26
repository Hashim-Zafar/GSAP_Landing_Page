import { cocktailLists } from "../constants";
import { mocktailsList } from "../constants";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);
const Pricing = () => {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#cocktails",
        start: "top 30% ",
        end: "bottom 80%",
        scrub: true,
      },
    });

    tl.from("#c-Left-Leaf", {
      x: -100,
      y: 100,
    }).from("#c-Right-Leaf", {
      x: 100,
      y: 100,
    });
  }, []);
  return (
    <section id="cocktails" className="noisy">
      <img
        id="c-Left-Leaf"
        src="/images/cocktail-left-leaf.png"
        alt="Leaft leaf"
      />
      <img
        id="c-Right-Leaf"
        src="/images/cocktail-right-leaf.png"
        alt="Right leaf"
      />
      <div className="list">
        <div className="popular">
          <h2>Most popular cocktails</h2>
          <ul>
            {cocktailLists.map(({ name, country, detail, price }) => (
              <li key={name}>
                <div className="me-28">
                  <h3>{name}</h3>
                  <p>
                    {country} | {detail}
                  </p>
                </div>
                <span>{price}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="loved">
          <h2>Most popular mocktails</h2>
          <ul>
            {mocktailsList.map(({ name, country, detail, price }) => (
              <li key={name}>
                <div className="me-28">
                  <h3>{name}</h3>
                  <p>
                    {country} | {detail}
                  </p>
                </div>
                <span>{price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
export default Pricing;
