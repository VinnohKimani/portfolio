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
      skill: "git",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    },
  ];

  return (
    <div id="skills" className="bg-white pt-40 pb-40 px-20">
      <h1 className="text-3xl text-center text-black font-bold font-display transition-all duration-300 hover:scale-110 relative after:content-[''] after:block after:h-[3px] after:w-10 after:bg-blue-600 after:mx-auto after:mt-1 after:rounded-xl">
        Skills
      </h1>

      <div className="mt-10 grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 gap-6 place-items-center">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="bg-gray-50 border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl p-6 flex flex-col items-center justify-center hover:-translate-y-2 w-40 h-40"
          >
            <img
              src={skill.icon}
              alt={skill.skill}
              className={`w-12 h-12 ${
                skill.skill === "React" ? "animate-spin-slow" : ""
              }`}
            />

            <h3 className="mt-4 text-blue-600 font-semibold text-center">
              {skill.skill}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};
