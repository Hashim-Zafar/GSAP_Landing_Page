import { ScrollTrigger, SplitText } from "gsap/all";
import gsap from "gsap";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Pricing from "./components/Pricing";

import { useRef } from "react";
import BentoGird from "./components/BentoGrid";
import Art from "./components/Art";
import Slider from "./components/Slider";
import Contacts from "./components/Contacts";

gsap.registerPlugin(ScrollTrigger, SplitText);
const App = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <Pricing />
      <BentoGird />
      <Art />
      <Slider />
      <Contacts />
    </main>
  );
};

export default App;
