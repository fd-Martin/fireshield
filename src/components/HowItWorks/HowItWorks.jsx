import { FaSearch, FaHandshake, FaChalkboardTeacher } from "react-icons/fa";
import "animate.css";

const HowItWorks = () => {
  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12 animate__animated animate__flash">
        How SkillSwap Works
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center px-8">
        
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition animate__animated animate__fadeInUp" style={{ animationDelay: "0s" }}>
          <FaSearch className="text-5xl mx-auto mb-4 text-blue-600" />
          <h3 className="font-semibold text-xl mb-2">Find a Skill</h3>
          <p className="text-gray-600">
            Browse skills like music, technology, fitness, and more offered by verified providers.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition animate__animated animate__fadeInUp" style={{ animationDelay: "0.2s" }}>
          <FaHandshake className="text-5xl mx-auto mb-4 text-green-600" />
          <h3 className="font-semibold text-xl mb-2">Connect & Book</h3>
          <p className="text-gray-600">
            Choose a skill provider, check ratings, schedule a session, and book a slot.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition animate__animated animate__fadeInUp" style={{ animationDelay: "0.4s" }}>
          <FaChalkboardTeacher className="text-5xl mx-auto mb-4 text-purple-600" />
          <h3 className="font-semibold text-xl mb-2">Learn & Grow</h3>
          <p className="text-gray-600">
            Join the class, improve your skills, and leave a review to help others.
          </p>
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
