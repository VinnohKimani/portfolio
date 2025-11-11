import React from "react";

const FooterSection = () => {
  return (
    <footer className=" mt-12 py-8  bg-gray-50">
      <div className="text-center text-[rgb(32,146,233)]">
        © {new Date().getFullYear()} Vincent Kimani. All Rights Reserved
      </div>
    </footer>
  );
};

export default FooterSection;
