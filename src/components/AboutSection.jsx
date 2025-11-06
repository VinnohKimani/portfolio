import React from "react";

export const AboutSection = () => {
  const aboutMe = "";

  return (
    <div id="about" className="bg-white pt-40 pb-40">
      <h1 className="pt-7 font-display text-3xl text-center hover:cursor-pointer relative text-black font-bold transition-all duration-300 hover:scale-110 after:content-[''] after:block after:h-[3px] after:w-16 after:bg-blue-600 after:mx-auto after:mt-1 after:rounded-xl">
        About Me
      </h1>
      <p className="mt-10 pt-15 mx-auto text-center max-w-xl text-gray-700 leading-relaxed">
        {aboutMe}
      </p>
    </div>
  );
};
