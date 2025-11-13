import React, {  useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";

import toast from "react-hot-toast";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
const Login = () => {
  const { signInUser, signInWithGoogle } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  //login form
  const handleSignIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value.trim();
    const password = form.password.value;

    if (!email || !password) {
      toast.error("Please fill in both fields!");
      return;
    }

    signInUser(email, password)
      .then(() => {
        toast.success("Login successful!");
      navigate(location.state?.pathname || "/");


      })
      .catch((err) => {
        if (err.message.includes("auth/invalid-credential")) {
          toast.error("Invalid email or password!");
        } else {
          toast.error(err.message);
        }
      });
  };

  //Google login
  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then(() => {
        toast.success("Logged in with Google!");
       navigate(location.state?.pathname || "/");

      })
      .catch((err) => toast.error(err.message));
  };

  return (
    <div className="card bg-base-100 w-full max-w-sm mx-auto shadow-2xl my-12">
      <div className="card-body">
        <h1 className="text-3xl font-bold text-center mb-6">Login</h1>

        {/* Email + Password Form */}
        <form onSubmit={handleSignIn}>
          <label className="label font-medium">Email</label>
          <input
            type="email"
            name="email"
            className="input input-bordered w-full"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="label mt-3 font-medium">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              className="input input-bordered w-full pr-10"
              placeholder="Enter your password"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 cursor-pointer select-none text-xl"
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>



          <div className="mt-2 text-right">
            <Link
              to={`/forgot-password?email=${encodeURIComponent(email)}`}
              className="link link-hover text-blue-500"
            >
              Forgot Password?
            </Link>
          </div>

          <button className="btn btn-neutral w-full mt-4">Login</button>
        </form>

        {/* Google Login */}
        <button
          onClick={handleGoogleSignIn}
          className="btn bg-white text-black border w-full mt-3 flex items-center justify-center gap-2"
        >
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            alt="google"
            className="w-5 h-5"
          />
          Login with Google
        </button>

        {/* Signup Link */}
        <p className="mt-4 text-center text-sm">
          Don’t have an account?{" "}
          <Link className="text-blue-600 font-semibold" to="/register">
            Register Here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
