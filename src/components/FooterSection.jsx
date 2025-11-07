import React from "react";

const FooterSection = () => {
  return (
    <footer className=" mt-12 py-8  bg-gray-50">
      <div className="text-center text-blue-600">
        © {new Date().getFullYear()} Vincent Kimani. All Rights Reserved
      </div>
    </footer>
  );
};

export default FooterSection;
