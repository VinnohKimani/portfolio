import React from "react";

export const EducationSection = () => {
  const educations = [
    {
      id: "jkuat",
      image: "/jkuat.png",
      name: "Jomo Kenyatta University of Agriculture and Technology",
      course: "Bachelor of Science in Business Computing",
      duration: "2024 - 2028",
      status: "In progress...",
    },
    {
      id: "aws",
      image: "/aws1.png",
      name: "Amazon Web Services",
      course: "Cloud Computing",
      duration: "September - December 2025",
      status: "Completed",
    },
    {
      id: "moringa",
      image: "/moringa-school-Logo.png",
      name: "Moringa School",
      course: "Certificate in Software Engineering",
      duration: "Feb - July 2025",
      status: "Completed",
    },
  ];

  return (
    <div id="education" className="bg-gray-50 px-6 md:px-20 py-12 md:py-16">
      <div className="mb-12 text-center">
        <h2 className="pt-10 md:text-4xl font-bold font-display mb-2 hover:cursor-pointer hover:scale-105 duration-300 after:content-[''] after:block after:h-[3px] after:w-16 after:bg-[rgb(32,146,233)] after:mx-auto after:mt-1 after:rounded-xl">
          Education
        </h2>
      </div>

      <div className="mt-12 flex flex-col md:px-20 gap-8 pb-12">
        {educations.map((education) => (
          <div
            key={education.id}
            className="bg-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] rounded-xl p-6 w-full md:max-w-3xl mx-auto hover:cursor-pointer"
          >
            <div className="md:flex items-center gap-6">
              <img
                src={education.image}
                alt={education.name}
                className="w-40 h-40 object-contain mx-auto md:mx-0"
              />
              <div>
                <h2 className="md:text-4xl font-display font-extrabold  text-[rgb(32,146,233)] mb-1">
                  {education.name}
                </h2>
                <p className="text-black md:text-2xl font-body font-medium pt-4">
                  {education.course}
                </p>
                <p className="text-black font-body italic mt-1">
                  {education.duration}
                </p>
                <p className="text-[rgb(32,146,233)] font-body font-medium pt-4">
                  {education.status}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
