import React from "react";

export const SkillsSection = () => {
  const skills = [
    {
      id: "1",
      skill: "JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
      id: "2",
      skill: "HTML",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    {
      id: "3",
      skill: "React",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      id: "4",
      skill: "Python",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      id: "5",
      skill: "CSS",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },
    {
      id: "6",
      skill: "Flask",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
    },
    {
      id: "7",
      skill: "C programming",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
    },
    {
      id: "8",
      skill: "TailwindCSS",
      icon: "https://www.svgrepo.com/show/374118/tailwind.svg",
    },
    {
      id: "9",
      skill: "Git",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    },
  ];

  return (
    <div id="skills" className="min-h-screen px-6 md:px-20 py-16">
      <div className="mb-12 text-center">
        <h2 className="pt-12 md:text-4xl font-bold font-display mb-2 after:content-[''] after:block after:h-[3px] after:w-16 after:bg-[rgb(32,146,233)] after:mx-auto after:mt-1 after:rounded-xl hover:cursor-pointer hover:scale-105 transition-all duration-300">
          My Skills
        </h2>
      </div>

      <div className="grid md:grid-cols-3 grid-cols-2 gap-6 md:gap-8 place-items-center w-full max-w-5xl mx-auto">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="bg-white border border-gray-100 shadow-md hover:cursor-pointer hover:shadow-lg transition-all duration-300 rounded-xl p-6 flex flex-col items-center justify-center hover:-translate-y-2 w-36 h-36"
          >
            <img
              src={skill.icon}
              alt={skill.skill}
              className={`w-12 h-12 ${
                skill.skill === "React" ? "animate-spin-slow" : ""
              }`}
            />
            <h3 className="mt-3 text-[rgb(32,146,233)] font-medium text-center text-sm">
              {skill.skill}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};
