import React from "react";
import { useNavigate } from "react-router";

const SkillSingleCard = ({ skill }) => {
  const navigate = useNavigate();
  const { skillName, price, rating, image, skillId } = skill;

  return (
    <div className="card bg-base-200 shadow-md hover:shadow-xl transition">
      <figure className="h-48 p-4">
        <img
          src={image}
          alt={skillName}
          className="w-full h-full object-cover"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title text-xl font-bold">{skillName}</h2>

        <div className="flex justify-between mt-3">
          <span className="font-semibold">Rating: {rating}</span>
          <span className="font-semibold"> Price: ${price}</span>
        </div>
      </div>

      <button
        onClick={() => navigate(`/skills/${skillId}`)}
        className="btn w-full  bg-base-200 text-black hover:bg-black hover:text-white transition duration-300"
      >
        View Details
      </button>
    </div>
  );
};

export default SkillSingleCard;
