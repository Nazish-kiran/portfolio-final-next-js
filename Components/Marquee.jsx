"use client"
import React from "react";
import { motion } from "framer-motion"

const Marquee = () => {
  return (
    <div className="bg-[#F8F8F9] font-[poppins] rounded-2xl py-3 overflow-hidden relative -z-10 " style={{translate:"0px -45px"}}>
        <motion.div  initial={{x:"0%"}} animate={{x:"-100%"}} transition={{ease: "linear", repeat:Infinity , duration : 14}} className="flex gap-35">
      {[
        "Development",
        "Portfolio",
        "Artificial Intelligence",
        "E-Commerce",
        "Development",
        "Portfolio",
        "Artificial Intelligence",
        "E-Commerce","Development",
        "Portfolio",
        "Artificial Intelligence",
        "E-Commerce",
      ].map((elem, index) => {
        return <span key={index} className="whitespace-nowrap"> {elem}</span>
      })}
       </motion.div>
    </div>
  );
};

export default Marquee;
