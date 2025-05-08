import React, { useState, useEffect, useContext } from "react";
import { useLocation, useNavigate } from "react-router";
// import { AuthContext } from "../../provider/AuthContext";
import { toast } from "react-toastify";
import { AuthContext } from "../provider/AuthContext";

const ForgetPassword = () => {
  const { resetPassword } =useContext(AuthContext) || {};
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const emailFromQuery = queryParams.get("email") || "";

  const [email, setEmail] = useState(emailFromQuery);

  const handleReset = (e) => {
    e.preventDefault();
    if (!email) {
      toast.warn("Please enter your email.");
      return;
    }

    resetPassword(email)
      .then(() => {
        toast.success("Password reset email sent!");
        // Delay a bit before redirecting
        setTimeout(() => {
          window.location.href = "https://mail.google.com/";
        }, 1500);
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="max-w-md mx-auto my-20 p-6 border rounded-lg ">
      <h2 className="text-2xl font-semibold text-center mb-4">Reset Password</h2>
      <form onSubmit={handleReset} className="space-y-4">
        <div>
          <label htmlFor="email" className="block mb-1 font-medium">
            Your Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
};

export default ForgetPassword;
