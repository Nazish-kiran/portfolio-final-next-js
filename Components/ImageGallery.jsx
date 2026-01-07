"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const ImageGallery = () => {
  const ref = useRef(null);

  // Track scroll progress for this section
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Transform values for parallax motion
  const yLeftRight = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const yCenter = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  // Smooth interpolation (spring physics)
  const smoothYLeftRight = useSpring(yLeftRight, {
    stiffness: 60,   // lower = smoother
    damping: 30,     // higher = less bounce
    mass: 0.5,       // lower = faster
  });

  const smoothYCenter = useSpring(yCenter, {
    stiffness: 60,
    damping: 30,
    mass: 0.5,
  });

  return (
    <div
      ref={ref}
      className="w-full h-[200vh] rounded-[30px] bg-black px-10 mb-20 overflow-hidden flex gap-5 justify-center"
    >
      {/* Left column */}
      <motion.div
        style={{ y: smoothYLeftRight }}
        className="flex flex-col justify-center gap-5 w-[30%]"
      >
        {[{ src:"/estate.png" ,}, {src: "/renax.png"},{ src: "/ecomus.png"},{ src: "/multcast.png"}].map(
          (elem, index) => (
            <div
              className="overflow-hidden min-h-[75vh] rounded-[20px] cursor-pointer"
              key={index}
            >
              <img
                src={elem.src}
                alt=""
                className="hover:scale-110 w-full h-full object-cover transition-transform duration-700 ease-out"
              />
            </div>
          )
        )}
      </motion.div>

      {/* Center column */}
      <motion.div
        style={{ y: smoothYCenter }}
        className="flex flex-col justify-center gap-5 w-[30%]"
      >
        {["/thumb-3.webp", "/pato.png", "/ochi.png", "/nazish.png", "/coffee.png"].map(
          (elem, index) => (
            <div
              className="overflow-hidden min-h-[75vh] rounded-[20px] cursor-pointer"
              key={index}
            >
              <img
                src={elem}
                alt=""
                className="hover:scale-110 w-full h-full object-cover transition-transform duration-700 ease-out"
              />
            </div>
          )
        )}
      </motion.div>

      {/* Right column */}
      <motion.div
        style={{ y: smoothYLeftRight }}
        className="flex flex-col justify-center gap-5 w-[30%]"
      >
        {["/themed.png", "/aw.png", "/n8n.png", "/thumb-3.webp"].map(
          (elem, index) => (
            <div
              className="overflow-hidden min-h-[75vh] rounded-[20px] cursor-pointer"
              key={index}
            >
              <img
                src={elem}
                alt=""
                className="hover:scale-110 w-full h-full object-cover transition-transform duration-700 ease-out"
              />
            </div>
          )
        )}
      </motion.div>
    </div>
  );
};

export default ImageGallery;
