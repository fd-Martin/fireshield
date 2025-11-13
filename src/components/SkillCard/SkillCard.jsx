import React, { useEffect, useState } from "react";
import SkillSingleCard from "./SkillSingleCard";
import "animate.css";

const SkillCard = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("./skill.json")
      .then((res) => res.json())
      .then((data) => {
        setSkills(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto my-10">
      <h1 className="text-3xl font-bold mb-6 text-center animate__animated animate__bounce">
        Popular Skills
      </h1>

      {loading ? (
        <div className="flex justify-center py-16">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 px-8">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="animate__animated animate__fadeInUp"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <SkillSingleCard skill={skill} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SkillCard;
