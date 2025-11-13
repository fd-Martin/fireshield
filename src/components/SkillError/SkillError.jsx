import React from "react";
import { Link } from "react-router";

const SkillError = () => {
  return (
    <div>
      <div className="text-center mt-20">
        <h2 className="text-5xl font-semibold text-black mb-4">
          OPPS!! Skill NOT FOUND
        </h2>
        <p className="text-[#627382] mb-6">
          The Skill you are requesting is not found on our system. please try
          another skills
        </p>
        <Link
          to="/"
          className="btn bg-linear-to-tl from-[#9F62F2] to-[#632EE3] text-white text-[16px] px-8 py-2"
        >
          Go Back!
        </Link>
      </div>
    </div>
  );
};

export default SkillError;
