import React from "react";
import { MapPin, Phone, Mail, Github } from "lucide-react";

export const HeroSection = () => {
  const name = "Vincent Macharia Kimani";
  const title = "Software Engineer";
  const pitch = `Fueled by passion for inovation, I turn ideas to reality and problems into solutions through interactive, functional, seamless and scalable  applications.`;
  const location = "Thika, Kiambu";
  const contact = "0701804607";

  return (
    <div id="home" className=" bg-gray-50 mx-auto px-20 pt-20">
      <div className="pt-20 pb-20">
        <img
          src="https://readme-typing-svg.demolab.com?font=Merriweather&weight=900&duration=4000&pause=500&color=5F9CFA&background=F9FAFB&width=435&lines=Hello%2C+I+am"
          alt="Typing SVG"
        />
        <h2 className="font-display md:text-3xl font-bold mb-4">{name}</h2>
        <h1 className="font-display  text-6xl text-[rgb(32,146,233)] font-extrabold pt-4 mb-3">
          {title}
        </h1>
        <p className="font-body pt-5 max-w-xl">{pitch}</p>
      </div>
      <div className=" flex flex-wrap gap-4">
        <button className="flex items-center gap-2 border-2 border-[rgb(32,146,233)] text-black font-medium px-5 py-2 rounded-xl transition-all duration-300 hover:bg-blue-500 hover:text-white hover:scale-110 shadow-sm">
          <a href="#contact">Get In Touch</a>
        </button>

        <button className="flex items-center gap-2 border-2 border-[rgb(32,146,233)] text-black font-medium px-5 py-2 rounded-xl transition-all duration-300 hover:bg-blue-500 hover:text-white hover:scale-110 shadow-sm">
          <Github size={18} />
          <a
            href="https://github.com/VinnohKimani"
            target="_blank"
            rel="noopener noreferrer"
          >
            Github
          </a>
        </button>
        <button className="flex items-center gap-2 border-2 border-[rgb(32,146,233)] text-black font-medium px-5 py-2 rounded-xl transition-all duration-300 hover:bg-blue-500 hover:text-white hover:scale-110 shadow-sm">
          <a
            href="/VincentKimani_CV (1).pdf"
            target="_blank"
            rel="noopener
          noreferrer"
          >
            View CV
          </a>
        </button>
      </div>
      <div className="mt-15 pb-10 flex justify-center flex-wrap gap-6 text-black hover:cursor-pointer">
        <div className="flex items-center gap-2 hover:text-[rgb(32,146,233)]">
          <MapPin size={18} className="text-[rgb(32,146,233)]" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-2 hover:text-[rgb(32,146,233)]">
          <Phone size={18} className="text-[rgb(32,146,233)]" />
          <span>{contact}</span>
        </div>
        <a
          href="mailto:vincentmachariakimani@gmail.com"
          className="flex items-center gap-2 hover:text-[rgb(32,146,233)]"
        >
          <Mail size={18} className="text-[rgb(32,146,233)]" />
          <span>vincentmachariakimani@gmail.com</span>
        </a>
      </div>
    </div>
  );
};
