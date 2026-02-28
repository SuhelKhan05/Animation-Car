import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import car from "../assets/car.jpg";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const container = useRef();
  const carRef = useRef();
  const maskRef = useRef();

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=1000",
          scrub: 1,
          pin: true,
        },
      });

      tl.to(carRef.current, { x: "100vw", ease: "none" }, 0).to(
        maskRef.current,
        { width: "100%", ease: "none" },
        0,
      );

      tl.from(
        ".stat-box",
        {
          opacity: 0,
          scale: 0.5,
          y: 50,
          stagger: 0.1,
          duration: 0.5,
        },
        0.2,
      );
    },
    { scope: container },
  );

  return (
    <div ref={container} className="bg-gray-100 overflow-hidden">

      <div className="h-screen flex flex-col justify-center items-center relative">

        <div className="flex gap-4 mb-10 w-[80%]  justify-end text-center">
          <div className="stat-box p-4 bg-[#d4ff5e] rounded-xl w-70  shadow-md">
            <h3 className="text-8xl font-bold">58%</h3>
            <p className="text-[10px] uppercase">Increase in pick up</p>
          </div>

          <div className="stat-box p-4 bg-black text-white rounded-xl  w-70 shadow-md">
            <h3 className="text-8xl font-bold">27%</h3>
            <p className="text-[10px] uppercase">Increase in pick up</p>
          </div>
        </div>

        <div className="relative w-full h-50 flex items-center">
          <div className="absolute inset-0 bg-[#333]" />
          <div
            ref={maskRef}
            className="absolute h-full w-0 bg-[#3ee681] z-10 overflow-hidden flex items-center whitespace-nowrap"
          >
            <h1 className="ml-10  text-8xl text-center font-black tracking-[1rem] text-black">
              {" "}
              WELCOME ITZFIZZ
            </h1>
          </div>
          <img
            ref={carRef}
            className="absolute  -left-32 h-40 z-20"
            src={car}
            alt="car"
          />
        </div>

        <div className="flex gap-4 mt-10 w-[80%] justify-start text-center">
          <div className="stat-box p-4 bg-[#71c9f8] rounded-xl w-70 shadow-md">
            <h3 className="text-8xl font-bold">23%</h3>
            <p className="text-[10px] uppercase">Decreased calls</p>
          </div>

          <div className="stat-box p-4 bg-[#ff8533] rounded-xl w-70 shadow-md">
            <h3 className="text-8xl font-bold ">40%</h3>
            <p className="text-[10px] uppercase">Decreased calls</p>
          </div>
        </div>


      </div>

    </div>
  );
};

export default Hero;
