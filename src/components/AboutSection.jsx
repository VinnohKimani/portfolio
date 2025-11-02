import React from "react";

export const AboutSection = () => {
    const aboutMe = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam corporis, eos aliquid illo iusto iste quisquam expedita fugiat consequatur porro optio odit dolorum corrupti nisi dolores ipsa deleniti nostrum ullam. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repellat suscipit quasi natus? Vero voluptate autem iure. Aut nulla molestiae inventore ut, autem, impedit rem aperiam aliquam veritatis dolor sequi! Architecto!"
  return (
    <div id="about" className="bg-white pt-40 pb-40">
      <h1 className="pt-7  text-3xl text-center hover:cursor-pointer relative text-black font-bold transition-all duration-300 hover:scale-110 after:content-[''] after:block after:h-[3px] after:w-16 after:bg-black after:mx-auto after:mt-1 after:rounded-xl">
        About Me
      </h1>
      <p className="mt-10 pt-15 mx-auto text-center max-w-xl text-gray-700 leading-relaxed">
        {aboutMe}
      </p>
    </div>
  );
};
