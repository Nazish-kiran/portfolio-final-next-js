import React from "react";

const Banner = () => {
  return (
    <>
      <div className="flex flex-col md:flex-row  gap-3">
        <div className="w-full md:w-[50%]">
          <h1 className="text-[4vw] font-medium leading-tight font-[poppins]"> <span className="text-[#b6bcc6]">
            Creating bold visual
            </span> narratives that inspire and engage.</h1>
        </div>
        <div className="w-full md:w-[50%] flex justify-end">
            <div className="overflow-hidden rounded-[20px] h-[340px] w-[420px] ">
            <video src="/video.mp4" autoPlay muted loop playsInline className=" object-cover w-[100%] h-[100%]"></video>
            </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
