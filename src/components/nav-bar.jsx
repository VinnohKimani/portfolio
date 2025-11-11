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
    // { id: "#blog", name: "Blog" },
    { id: "#contact", name: "Contact" },
  ];
  return (
    <nav className="w-full fixed bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-20 py-3 flex justify-between">
        <h1 className="text-3xl font-bold font-display text-[rgb(32,146,233)] hover:cursor-pointer">
          VMK
        </h1>
        <ul className="flex font-body space-x-10">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.id}
                onClick={() => setActive(link.id)}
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
