import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import SkillError from "../SkillError/SkillError";

const SkillDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [skill, setSkill] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  // Book session form state
  const [name, setName] = useState(user?.displayName);
  const [email, setEmail] = useState(user?.email);

  useEffect(() => {
    fetch("/skill.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => item.skillId === parseInt(id));
        setSkill(found);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [id]);

  const handleBookSession = (e) => {
    e.preventDefault();
    if (!name || !email) {
      toast.error("Please fill in both fields!");
      return;
    }
    toast.success(`Session booked successfully for ${name}!`);
    setName("");
    setEmail("");
  };

  if (loading)
    return (
      <span className="loading loading-spinner text-success mt-20 flex justify-center"></span>
    );

  if (!skill) return <SkillError></SkillError>;

  return (
    <div className="max-w-4xl mx-auto my-10 card bg-base-100 shadow-xl overflow-hidden px-8">
      <div className="pt-8">
        <figure className="">
          <img
            src={skill.image}
            alt={skill.skillName}
            className="w-full h-96 object-cover"
          />
        </figure>

        <div className="card-body">
          <h2 className="text-2xl md:text-5xl font-bold">{skill.skillName}</h2>
          <p className="text-lg text-gray-500 my-2">{skill.category}</p>

          <div className="flex flex-col gap-4 items-start mb-4">
            <span className=" text-lg md:text-2xl font-semibold">
              Rating: {skill.rating}
            </span>
            <span className=" text-lg md:text-2xl font-semibold">
              Price : ${skill.price}
            </span>
            <span className=" text-gray-600 text-lg md:text-2xl font-semibold">
              Slots: {skill.slotsAvailable}
            </span>
          </div>

          <p className="mb-4 text-xl font-normal">{skill.description}</p>

          <div className="mt-6  text-gray-600 mb-6 text-md md:text-lg font-semibold">
            <p>
              <strong>Provider:</strong> {skill.providerName}
            </p>
            <p>
              <strong>Contact:</strong> {skill.providerEmail}
            </p>
          </div>

          {/* Book Session Form */}
          <div className="mt-6">
            <h3 className="text-2xl font-bold mb-4">Book a Session</h3>
            <form onSubmit={handleBookSession}>
              <label className="label font-medium">Name</label>
              <input
                type="text"
                className="input input-bordered w-full mb-3"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
              />

              <label className="label font-medium">Email</label>
              <input
                type="email"
                className="input input-bordered w-full mb-3"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
              <button type="submit" className="btn btn-primary w-full mt-3">
                Book Session
              </button>
            </form>
            <button
              onClick={() => navigate("/")}
              className="btn btn-warning w-full mt-3 border"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillDetails;
