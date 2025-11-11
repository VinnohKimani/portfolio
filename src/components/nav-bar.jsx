import { useEffect, useState } from "react";
import React from "react";

const NavBar = () => {
  const [active, setActive] = useState("#home");
  const links = [
    { id: "#home", name: "Home" },
    { id: "#about", name: "About" },
    { id: "#education", name: "Education" },
    { id: "#skills", name: "Skills" },
    { id: "#projects", name: "Projects" },
    { id: "#contact", name: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      let currentSection = "#home"; 

      links.forEach((link) => {
        const section = document.querySelector(link.id);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (
            window.scrollY >= top - 100 &&
            window.scrollY < top + height - 100
          ) {
            currentSection = link.id;
          }
        }
      });

      setActive(currentSection);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className="w-full fixed bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-20 sm:px-20 py-3 flex justify-between items-center pt-6">
        <h1 className="text-4xl font-bold font-display text-[rgb(32,146,233)] hover:cursor-pointer">
          VMK
        </h1>
        <ul className="flex font-body space-x-6 sm:space-x-10">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.id}
                className={`pb-1 ${
                  active === link.id
                    ? "text-[rgb(32,146,233)] border-b-2 border-blue-500"
                    : "text-black hover:text-[rgb(32,146,233)] hover:cursor-pointer"
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
