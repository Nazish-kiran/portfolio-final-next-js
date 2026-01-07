import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center mt-4 mb-25">
      <h1 className="text-4xl font-semibold font-[poppins]">Nazish Kiran.</h1>
      <div className="flex items-center gap-8 ">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.00004 17.0001C13.4183 17.0001 17.0001 13.4184 17.0001 9.00006C17.0001 4.58176 13.4183 1.00002 9.00004 1.00002C4.58174 1.00002 1 4.58176 1 9.00006C1 13.4184 4.58174 17.0001 9.00004 17.0001Z"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>
          <path
            d="M19.0004 18.9999L14.6504 14.6499"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>
        </svg>
        <button className="rounded-full bg-black w-12 h-12 flex flex-col items-center justify-center gap-1">
          <span className="w-[13px] h-0.5 rounded-[10px] bg-white block"></span>
          <span className="w-[22px] h-0.5 rounded-[10px] bg-white block"></span>
          <span className="w-[13px] h-0.5 rounded-[10px] bg-white block"></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
