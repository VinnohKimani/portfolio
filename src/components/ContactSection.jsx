import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRedditAlien } from "@fortawesome/free-brands-svg-icons";
import { Github, LinkedinIcon, Mail, MapPin, Phone } from "lucide-react";
import React from "react";

const ContactSection = () => {
  const phone = "0701804607";
  const email = "vincentmachariakimani@gmail.com";
  const location = "Thika Kiambu";
  const gitHub = "https://github.com/VinnohKimani";
  const linkedIn =
    "https://www.linkedin.com/in/vincent-kimani-082575373/overlay/about-this-profile/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3B9S6u3v1xROi1UER22MbItg%3D%3D";

  const reddit = "https://www.reddit.com/user/Defiant_North6012/";

  return (
    <div id="contact" className="px-20 pt-40 pb-20 ">
      <h1 className="text-3xl text-center font-display hover:cursor-pointer relative text-black font-bold transition-all duration-300 hover:scale-110 after:content-[''] after:block after:h-[3px] after:w-16 after:bg-blue-600 after:mx-auto after:mt-1 after:rounded-xl">
        Get In Touch
      </h1>
      <div className="grid grid-cols-2 gap-8 pt-5">
        <div className="mx-w-auto rounded-xl bg-gray-50 shadow-md hover:shadow-lg transition-all duration-300 p-6 flex mt-4">
          <Mail size={40} className="text-blue-600" />
          <div className="ml-4">
            <h1 className="text-lg font-semibold font-display text-blue-600">
              Email
            </h1>
            <p className="text-black italic font-body ">{email}</p>
          </div>
        </div>
        <div className="mx-w-auto rounded-xl bg-gray-50 shadow-md hover:shadow-lg transition-all duration-300 p-6 flex mt-4">
          <Github size={40} className="text-blue-600" />
          <div className="ml-4">
            <h1 className="text-lg font-semibold font-display text-blue-600">
              Github
            </h1>
            <a
              href={gitHub}
              className="text-black italic font-body  hover:text-blue-600 "
            >
              VinnohKimani
            </a>
          </div>
        </div>

        <div className="mx-w-auto rounded-xl bg-gray-50 shadow-md hover:shadow-lg transition-all duration-300 p-6 flex mt-4">
          <Phone size={40} className="text-blue-600" />
          <div className="ml-4">
            <h1 className="text-lg font-semibold font-display text-blue-600">
              Phone
            </h1>
            <p className="text-black italic font-body ">{phone}</p>
          </div>
        </div>
        <div className="mx-w-auto rounded-xl bg-gray-50 shadow-md hover:shadow-lg transition-all duration-300 p-6 flex mt-4">
          <LinkedinIcon size={40} className="text-blue-600" />
          <div className="ml-4">
            <h1 className="text-lg font-semibold font-display text-blue-600">
              LinkedIn
            </h1>
            <a
              href={linkedIn}
              className="text-black italic font-body hover:text-blue-600 "
            >
              Vincent Kimani
            </a>
          </div>
        </div>

        <div className="mx-w-auto rounded-xl bg-gray-50 shadow-md hover:shadow-lg transition-all duration-300 p-6 flex mt-4">
          <MapPin size={40} className="text-blue-600" />
          <div className="ml-4">
            <h1 className="text-lg font-semibold font-display text-blue-600">
              Location
            </h1>
            <p className="text-black italic font-body ">{location}</p>
          </div>
        </div>

        <div className="mx-w-auto rounded-xl bg-gray-50 shadow-md hover:shadow-lg transition-all duration-300 p-6 flex mt-4">
          <FontAwesomeIcon
            icon={faRedditAlien}
            size="2x"
            className="text-blue-600"
          />
          <div className="ml-4">
            <h1 className="text-lg font-semibold font-display text-blue-600">
              Reddit
            </h1>
            <a
              href={reddit}
              className="text-black italic font-body  hover:text-blue-600"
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
