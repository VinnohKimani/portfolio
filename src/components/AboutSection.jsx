import React from "react";

export const AboutSection = () => {
  const aboutMe =
    "I am a software developer fueled by a passion for turning ideas into real, working projects. I enjoy building applications that not only function well but also make a tangible impact.           Currently, I am combining my web development skills with my expertise as an AWS Certified Cloud Practitioner to design scalable systems, all while pursuing a Bachelor’s degree in Business Computing. I value discipline, communication, honesty, and transparency. I believe these qualities are just as important as technical skills. I am eager to contribute to an innovative organization, utilizing my technical and cloud qualifications to deliver impactful results";

  return (
    <div id="about" className="bg-white px-20 pt-40 pb-40">
      <h1 className="pt-10 text-4xl text-center font-bold font-display mb-2  hover:scale-110 duration-300 after:content-[''] after:block after:h-[3px] after:w-15 after:bg-[rgb(32,146,233)] after:mx-auto after:mt-1 after:rounded-xl hover:cursor-pointer">
        About Me
      </h1>
      <div className="mt-10 max-w-3xl mx-auto bg-gray-50 shadow-lg rounded-2xl p-8 sm:p-10 transform hover:scale-[1.02] transition duration-300">
        {" "}
        <p className=" text-black text-lg leading-relaxed font-body text-center">
          {aboutMe}
        </p>
      </div>
    </div>
  );
};
