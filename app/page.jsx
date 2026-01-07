import Banner from "@/Components/Banner";
import BigName from "@/Components/BigName";
import ImageGallery from "@/Components/ImageGallery";
import Marquee from "@/Components/Marquee";
import Navbar from "@/Components/Navbar";
import Image from "next/image";

import AnimatedCursor from "react-animated-cursor";

export default function Home() {
  return (
    <>
    <AnimatedCursor
  color="#000"          // inner circle color
  innerSize={0}
  outerSize={10}
  innerScale={1}
  outerScale={1.7}
  outerAlpha={0} 
  showSystemCursor ={true}     // make outer circle slightly visible
  outerStyle={{
    border: "7px solid black",  // ensures visibility
    mixBlendMode: "exclusion",
  }}
  clickables={["a", "button", ".hover-target"]}
 
  innerScaleOnClick={8}   
  outerScaleOnClick={1.7} 
/>
      <div className=" px-5 md:px-15 lg:px-20 xl:px-30 ">
        <Navbar />
        <Banner />
      </div>
      <div className="mx-20">
        <Marquee />
      </div>
      <div className=" px-5 md:px-15 lg:px-20 xl:px-30 ">
        <BigName />
      </div>
      <div className="mx-3">
        <ImageGallery />
      </div>
    </>
  );
}
