import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import React from "react";

const links = [
  { id: "#home", name: "Home" },
  { id: "#about", name: "About" },
  { id: "#education", name: "Education" },
  { id: "#skills", name: "Skills" },
  { id: "#projects", name: "Projects" },
  { id: "#contact", name: "Contact" },
];

const NavBar = () => {
  const [active, setActive] = useState("#home");
  const [open, setOpen] = useState(false);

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
      <div className="max-w-7xl mx-auto px-6 md:px-20 sm:px-20 py-3 flex justify-between items-center pt-6">
        <a
          href="#home"
          className="text-4xl font-bold font-display text-[rgb(32,146,233)] hover:cursor-pointer"
        >
          VMK
        </a>
        <ul className="hidden md:flex font-body space-x-6 ">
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
        {/* {Mobile menu} */}
        <button
          className="md:hidden text-[rgb(32,146,233)]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 p-6">
          <ul className="flex flex-col space-y-4 font-body">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.id}
                  onClick={() => setOpen(false)}
                  className={`block ${
                    active === link.id
                      ? "text-[rgb(32,146,233)]"
                      : "text-black hover:text-[rgb(32,146,233)]"
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
