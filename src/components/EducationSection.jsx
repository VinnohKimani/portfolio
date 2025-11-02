import React from "react";

export const EducationSection = () => {
  const educations = [
    {
      id: "jkuat",
      name: "Jomo Kenyatta University of Agriculture and Technology",
      course: "Bachelor of Science in Business Computing",
      duration: "2024 - 2028",
    },
    {
      id: "moringa",
      name: "Moringa School",
      course: "Certificate in Software Engineering",
      duration: "Feb - July 2025",
    },
  ];

  return (
    <div id="education" className="bg-gray-50 pt-35 pb-35">
      <h1 className="text-3xl text-center hover:cursor-pointer relative text-black font-bold transition-all duration-300 hover:scale-110 after:content-[''] after:block after:h-[3px] after:w-16 after:bg-black after:mx-auto after:mt-1 after:rounded-xl">
        Education
      </h1>

      <div className="mt-12 flex flex-col items-center gap-8">
        {educations.map((education) => (
          <div
            key={education.id}
            className="bg-white shadow-md hover:shadow-lg transition-all duration-300 rounded-xl p-6 w-[90%] max-w-2xl"
          >
            <h2 className="text-xl font-semibold text-blue-600 mb-1">
              {education.name}
            </h2>
            <p className="text-gray-700 font-medium">{education.course}</p>
            <p className="text-gray-500 italic mt-1">{education.duration}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
