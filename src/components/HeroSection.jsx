import React from "react";
import { MapPin, Phone, Mail, Github } from "lucide-react";

export const HeroSection = () => {
  const name = "Vincent Macharia Kimani";
  const title = "Software Engineer";
  const pitch = `Fueled by passion for innovation, I turn ideas to reality and problems into solutions through interactive, functional, seamless and scalable applications.`;
  const location = "Thika, Kiambu";
  const contact = "0701804607";

  return (
    <div id="home" className="bg-gray-50 mx-auto px-4 py-6 md:px-20 md:pt-20 ">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-20">
        <div>
          <img
            src="https://readme-typing-svg.herokuapp.com?font=Merriweather&weight=900&duration=4000&pause=300&color=2092E9&background=F9FAFB00&vCenter=true&width=360&lines=Hello%2C+I'm"
            alt="Typing SVG"
          />
          <h2 className="font-display md:text-3xl font-bold mb-4">{name}</h2>
          <h1 className="font-display text-3xl md:text-6xl text-[rgb(32,146,233)] font-extrabold pt-4 mb-3">
            {title}
          </h1>
          <p className="font-body max-w-xl ">{pitch}</p>
          <div className="flex flex-wrap gap-4 md:mt-20 mt-5">
            <a
              href="#contact"
              className="flex items-center gap-2 border-2 border-[rgb(32,146,233)] text-black font-medium px-5 py-2 rounded-xl transition-all duration-300 hover:bg-blue-500 hover:text-white hover:scale-110 shadow-sm"
            >
              Get In Touch
            </a>
            <a
              href="https://github.com/VinnohKimani"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border-2 border-[rgb(32,146,233)] text-black font-medium px-5 py-2 rounded-xl transition-all duration-300 hover:bg-blue-500 hover:text-white hover:scale-110 shadow-sm"
            >
              <Github size={18} /> Github
            </a>
            <a
              href="/VincentKimani_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border-2 border-[rgb(32,146,233)] text-black font-medium px-5 py-2 rounded-xl transition-all duration-300 hover:bg-blue-500 hover:text-white hover:scale-110 shadow-sm"
            >
              View CV
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <img
            src="/Hero-section-image.png"
            alt="HeroSectionImage"
            className="w-full max-w-md h-auto object-contain pt-4 rounded-lg"
          />
        </div>
      </div>
      <div className="mt-15 pb-10 flex  justify-center flex-wrap gap-6 text-black hover:cursor-pointer">
        <div className="flex items-center gap-2 hover:text-[rgb(32,146,233)]">
          <MapPin size={18} className="text-[rgb(32,146,233)]" />
          <span>{location}</span>
        </div>
        <a
          href={`tel:${contact}`}
          className="flex items-center gap-2 hover:text-[rgb(32,146,233)]"
        >
          <Phone size={18} className="text-[rgb(32,146,233)]" />
          <span>{contact}</span>
        </a>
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
