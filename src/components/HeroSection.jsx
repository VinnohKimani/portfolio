import React from "react";
import { MapPin, Phone, Mail, Download, Github } from "lucide-react";

export const HeroSection = () => {
  const name = "Vincent Macharia Kimani";
  const title = "Software Engineer";
  const pitch =
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore dolorem consequatur, minus suscipit expedita vero optio odit nam, corrupti ullam obcaecati, sed laborum a quae fugit ipsam ex sunt neque.";
  const location = "Thika, Kiambu";
  const contact = "0701804607";

  return (
    <div className=" bg-gray-50 mx-auto">
      <div className="pt-20 pb-20">
        <img
          src="https://readme-typing-svg.demolab.com?font=Merriweather&weight=900&duration=4000&pause=500&color=5F9CFA&background=F9FAFB&width=435&lines=Hello%2C+I+am"
          alt="Typing SVG"
        />
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          {name}
        </h2>
        <h3 className="text-xl text-slate-700 mb-6">{title}</h3>
        <p className="max-w-xl">{pitch}</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-4">
        <button className="flex items-center gap-2 border-2 border-blue-500 text-black font-medium px-5 py-2 rounded-xl transition-all duration-300 hover:bg-blue-500 hover:text-white hover:scale-110 shadow-sm">
          Get In Touch
        </button>

        <button className="flex items-center gap-2 border-2 border-blue-500 text-black font-medium px-5 py-2 rounded-xl transition-all duration-300 hover:bg-blue-500 hover:text-white hover:scale-110 shadow-sm">
          <Github size={18} />
          Github
        </button>
        <button className="flex items-center gap-2 border-2 border-blue-500 text-black font-medium px-5 py-2 rounded-xl transition-all duration-300 hover:bg-blue-500 hover:text-white hover:scale-110 shadow-sm">
          <Download size={18} />
          Download CV
        </button>
      </div>
      <div className="mt-15 pb-10 flex justify-center flex-wrap gap-6 text-black hover:cursor-pointer">
        <div className="flex items-center gap-2 hover:text-blue-600">
          <MapPin size={18} className="text-blue-500" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-2 hover:text-blue-600">
          <Phone size={18} className="text-blue-500" />
          <span>{contact}</span>
        </div>
        <a
          href="mailto:vincentmachariakimani@gmail.com"
          className="flex items-center gap-2 hover:text-blue-600"
        >
          <Mail size={18} className="text-blue-500" />
          <span>vincentmachariakimani@gmail.com</span>
        </a>
      </div>
    </div>
  );
};
