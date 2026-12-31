import React from "react";

export const ProjectsSection = () => {
  const projects = [
    {
      id: "1",
      title: "Mash Collection Payment Platform",
      image: "/mashcollection.png",
      description:
        "Mash Collection Payment Platform is an application for retailers to initiate STK push payments. The app keeps a record of key transaction details (M-Pesa code, timestamp, and phone number) for easy tracking and reconciliation.",
      link: "https://mashcollectionmpesapayment.netlify.app/",
      githubLink: "https://github.com/VinnohKimani/mpesaApi-frontend-",
    },
    {
      id: "2",
      title: "Task Lister",
      image: "/taskLister.png",
      description:
        "The Task Lister is a modern mobile web app that helps users organize, track, and manage daily tasks on the go. It supports creating, editing, completing, and deleting tasks, offering a seamless mobile productivity experience built with React, Flask, and Tailwind CSS.",
      link: "https://tasklistar.netlify.app/",
      githubLink: "https://github.com/VinnohKimani/taskListerFrontend",
    },
    {
      id: "3",
      title: "Glow Archive",
      image: "/glowArchive.png",
      description:
        "Glow Archive is an information based beauty platform developed as part of a class project. It focuses on presenting skincare and beauty content with clarity, simplicity, and usability. Built using HTML and CSS, the project emphasizes clean structure, thoughtful layout, and user friendly design.",
      link: "https://glow-archive.vercel.app/",
      githubLink: "https://github.com/VinnohKimani/glowArchive",
    },
  ];

  return (
    <section id="projects" className="bg-gray-50 min-h-screen md:py-20">
      <div className="container mx-auto md:px-20">
        <h2 className="md:text-4xl text-center pt-5 font-bold text-black font-display mb-12 hover:cursor-pointer hover:scale-105 duration-300">
          My Projects
          <span className="block w-20 h-[3px] bg-[rgb(32,146,233)] mx-auto mt-3 rounded-full"></span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 m-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col bg-white rounded-xl shadow-md hover:shadow-xl duration-300 hover:scale-[1.02] hover:cursor-pointer overflow-hidden"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-6 flex flex-col justify-between grow">
                <h2 className="font-display md:text-2xl text-[rgb(32,146,233)] mb-3">
                  {project.title}
                </h2>
                <p className="text-black leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[rgb(32,146,233)] font-medium hover:underline"
                  >
                    Check it out →
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[rgb(32,146,233)] font-medium hover:underline"
                  >
                    View Repo →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
