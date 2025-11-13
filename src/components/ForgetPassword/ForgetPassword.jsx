import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import { useLocation } from "react-router";
import toast from "react-hot-toast";
const ForgetPassword = () => {
  const { resetPassword } = use(AuthContext);
  const [email, setEmail] = useState("");
  const location = useLocation();

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const emailParam = query.get("email");
    if (emailParam) setEmail(emailParam);
  }, [location.search]);

  const handleReset = (e) => {
    e.preventDefault();
    resetPassword(email)
      .then(() => {
        toast.success("Password reset email sent! Check your Gmail.");
        window.location.href = "https://mail.google.com";
      })
      .catch((err) => toast.error(err.message));
  };

  return (
    <div className="card bg-base-100 w-full mx-auto max-w-sm shadow-2xl mt-10">
      <div className="card-body">
        <h1 className="text-3xl font-bold text-center mb-4">Reset Password</h1>
        <form onSubmit={handleReset}>
          <label className="label">Email</label>
          <input
            type="email"
            className="input input-bordered w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button className="btn btn-neutral w-full mt-4">
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
