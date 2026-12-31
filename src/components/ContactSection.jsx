import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRedditAlien } from "@fortawesome/free-brands-svg-icons";
import { Github, LinkedinIcon, Mail, MapPin, Phone } from "lucide-react";
import React from "react";

const ContactSection = () => {
  const phone = "0701804607";
  const email = "vincentmachariakimani@gmail.com";
  const location = "Thika, Kiambu";
  const gitHub = "https://github.com/VinnohKimani";
  const linkedIn = "https://www.linkedin.com/in/vincent-kimani-082575373/";
  const reddit = "https://www.reddit.com/user/Defiant_North6012/";

  return (
    <div id="contact" className="md:px-20 pt-32 bg-white min-h-screen">
      <h2 className="md:text-3xl text-center font-display text-black font-bold transition-all duration-300 hover:scale-105 relative after:content-[''] after:block after:h-[3px] after:w-16 after:bg-[rgb(32,146,233)] after:mx-auto after:mt-1 after:rounded-xl">
        Get In Touch
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 m-6">
        {/* Email */}
        <div className="flex items-center bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 hover:scale-[1.02]">
          <Mail size={40} className="text-[#EA4335]" />
          <div className="ml-4">
            <h3 className="text-lg font-semibold font-display text-[#EA4335]">
              Email
            </h3>
            <a
              href={`mailto:${email}`}
              className="text-gray-800 italic font-body hover:text-blue-600 hover:underline break-all"
            >
              {email}
            </a>
          </div>
        </div>

        {/* GitHub */}
        <div className="flex items-center bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 hover:scale-[1.02]">
          <Github size={40} className="text-black" />
          <div className="ml-4">
            <h3 className="text-lg font-semibold font-display text-black">
              GitHub
            </h3>
            <a
              href={gitHub}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black italic font-body hover:text-blue-600 hover:underline"
            >
              VinnohKimani
            </a>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-center bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 hover:scale-[1.02]">
          <Phone size={40} className="text-[#34A853]" />
          <div className="ml-4">
            <h3 className="text-lg font-semibold font-display text-[#34A853]">
              Phone
            </h3>
            <a
              href={`tel:${phone}`}
              className="text-black italic font-body hover:text-blue-600 hover:underline"
            >
              {phone}
            </a>
          </div>
        </div>

        {/* LinkedIn */}
        <div className="flex items-center bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 hover:scale-[1.02]">
          <LinkedinIcon size={40} className="text-[#0077B5]" />
          <div className="ml-4">
            <h3 className="text-lg font-semibold font-display text-[#0077B5]">
              LinkedIn
            </h3>
            <a
              href={linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black italic font-body hover:text-blue-600 hover:underline"
            >
              Vincent Kimani
            </a>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 hover:scale-[1.02]">
          <MapPin size={40} className="text-[#FBBC05]" />
          <div className="ml-4">
            <h3 className="text-lg font-semibold font-display text-[#FBBC05]">
              Location
            </h3>
            <p className="text-black italic font-body">{location}</p>
          </div>
        </div>

        {/* Reddit */}
        <div className="flex items-center bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 hover:scale-[1.02]">
          <FontAwesomeIcon
            icon={faRedditAlien}
            size="2x"
            className="text-[#FF4500]"
          />
          <div className="ml-4">
            <h3 className="text-lg font-semibold font-display text-[#FF4500]">
              Reddit
            </h3>
            <a
              href={reddit}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black italic font-body hover:text-blue-600 hover:underline"
            >
              Vinnoh Kimani
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
