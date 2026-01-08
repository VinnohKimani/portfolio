import React from "react";

const FooterSection = () => {
  return (
    <footer className="mt-8 sm:mt-12 py-4 sm:py-6 md:py-8 bg-gray-50">
      <div className="text-center text-[rgb(32,146,233)] text-sm sm:text-base md:text-base px-4">
        © {new Date().getFullYear()} Vincent Kimani. All Rights Reserved
      </div>
    </footer>
  );
};

export default FooterSection;
