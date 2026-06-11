import React, { useRef, useEffect, useState } from "react";
import "./Hero.css";
import Navbar from "./Navbar";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Hero = () => {
  const [hovered, setHovered] = useState(null);

  const aliens = [
    { src: "/images/alien1.png", name: "Humungousaur" },
    { src: "/images/alien2.png", name: "Chromastone" },
    { src: "/images/alien3.png", name: "Big Chill" },
    { src: "/images/alien4.png", name: "Rath" },
    { src: "/images/alien5.png", name: "Swampfire" },
    { src: "/images/alien6.png", name: "Echo Echo" },
  ];

  const repeatedAliens = [...aliens, ...aliens, ...aliens];
  const sliderRef = useRef(null);
  const animRef = useRef(null);
  const speed = 1.5;

  const autoScroll = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft += speed;
      if (sliderRef.current.scrollLeft >= sliderRef.current.scrollWidth / 3) {
        sliderRef.current.scrollLeft = 0;
      }
    }
    animRef.current = requestAnimationFrame(autoScroll);
  };

  useEffect(() => {
    animRef.current = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  const scrollLeft = () => {
    sliderRef.current.scrollLeft -= 350;
  };

  const scrollRight = () => {
    sliderRef.current.scrollLeft += 350;
  };

  return (
    <div className="hero">
      <Navbar />

      <div className="slider-wrapper">
        <button className="hero-arrow" onClick={scrollLeft}>
          <FaChevronLeft size={22} />
        </button>

        <div className="alien-slider" ref={sliderRef}>
          {repeatedAliens.map((alien, i) => (
            <div
              className="alien-card"
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {hovered === i && (
                <div className="alien-popup">
                  <p className="popup-name">{alien.name}</p>
                </div>
              )}
              <img src={alien.src} alt={alien.name} />
            </div>
          ))}
        </div>

        <button className="hero-arrow" onClick={scrollRight}>
          <FaChevronRight size={22} />
        </button>
      </div>
    </div>
  );
};

export default Hero;