import React, { useContext, useState } from "react";
import {
  FaEye,
  FaEyeSlash,
  FaGithub,
  FaGoogle,
  FaTwitter,
} from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../provider/AuthContext";
import { Helmet } from "react-helmet";
import { toast } from "react-toastify";

const Login = () => {
  const { user, signinUser, signinGoogle,resetPassword } = useContext(AuthContext) || {};
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  // if (!user) return <p>Loading user info...</p>;
  // console.log(user)
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    signinUser(email, password)
      .then((result) => {
        toast.success('sign in successfully')
        navigate(from, { replace: true });
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.message)
      });

    // signinGoogle(email, password)
    // .then((results) => {
    //   navigate(from, { replace: true });
    // })
    //   .catch((error) => {
    //     console.log(error);
    //   });
  };

  const handleGoogleLogin = () => {
    signinGoogle()
      .then((result) => {
         toast.success("Google রেজিস্ট্রেশন সফল হয়েছে!");
        navigate(from, { replace: true });
      })
      .catch((error) => {
        console.error("Google login failed", error);
      });
  };

  // const handleResetPassword = () => {
  //   const emailInput = document.getElementById("email");
  //   const email = emailInput?.value;
  
  //   if (!email) {
  //     toast.warn("Please enter your email first.");
  //     return;
  //   }
  
  //   resetPassword(email)
  //     .then(() => {
  //       toast.success("Password reset email sent! Please check your inbox.");
  //     })
  //     .catch((error) => {
  //       toast.error(error.message);
  //     });
  // };
  
  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="">
      <Helmet>
        <title>Sign In | Eventoria</title>
        <meta
          name="description"
          content="This is your profile page on Eventoria."
        />
      </Helmet>
      <div className="w-full bg-gray-200  max-w-md mx-auto my-20 border p-8 space-y-3 rounded-xl dark:bg-gray-200 dark:text-gray-800">
        <h1 className="text-2xl font-bold text-center">Login</h1>
        <form
          onSubmit={handleLogin}
          noValidate=""
          action=""
          className="space-y-6"
        >
          <div className="space-y-1 text-sm">
            <label htmlFor="email" className="block dark:text-gray-600">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="enter your email"
              className="w-full px-4 py-3 border rounded-md "
            />
          </div>
          <div className="space-y-1 text-sm">
            <label htmlFor="password" className="block dark:text-gray-600">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                id="password"
                placeholder="Password"
                className="w-full px-4 py-3 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800 focus:dark:border-violet-600"
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute text-2xl right-2 top-3  text-gray-600"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            <div className="flex justify-end text-xs dark:text-gray-600">
            <p
      className="text-blue-600 underline cursor-pointer"
      onClick={() => navigate(`/forget-password?email=${email}`)}
    >
      Forgot Password?
    </p>
            </div>
          </div>
          <button
            type="submit"
            className="btn btn-secondary block  w-full p-3 text-center rounded-sm dark:text-gray-50 dark:bg-violet-600"
          >
            Sign in
          </button>
        </form>
        <div className="flex items-center pt-4 space-x-1">
          <div className="flex-1 h-px sm:w-16 dark:bg-gray-300"></div>
          <p className="px-3 text-sm dark:text-gray-600">
            Login with social accounts
          </p>
          <div className="flex-1 h-px sm:w-16 dark:bg-gray-300"></div>
        </div>
        <div className="flex justify-center space-x-4">
          <button
            onClick={handleGoogleLogin}
            aria-label="Log in with Google"
            className="p-3 rounded-sm"
          >
            <FaGoogle />
          </button>
          <button aria-label="Log in with Twitter" className="p-3 rounded-sm">
            <FaTwitter />
          </button>
          <button aria-label="Log in with GitHub" className="p-3 rounded-sm">
            <FaGithub />
          </button>
        </div>
        <p className="text-xs text-center sm:px-6 dark:text-gray-600">
          Don't have an account?
          <Link to={"/register"} className="underline dark:text-gray-800 ">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
