import React, { use, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { FaEye, FaEyeSlash, FaGithub, FaGoogle, FaTwitter } from "react-icons/fa";
import { AuthContext } from '../../provider/AuthContext';

const Register = () => {
const [showPassword, setShowPassword] = useState(false)
  const {createUser,setUser, updateUser, signinGoogle} = use(AuthContext)
  const location = useLocation()
  const navigate = useNavigate()
  const from = location.state?.from?.pathname || '/';
  
  const handleRegister = (e) => {
    e.preventDefault()

    const form = e.target 
    const name = form.name.value 
    const photo = form.photo.value 
    const email = form.email.value 
    const password = form.password.value 

    // console.log({name,photo,email,password})

    createUser(email, password)
      .then(result => {
        const user = result.user
        updateUser({displayName:name, photoURL:photo})
         .then(()=>{
          setUser({...user, displayName:name, photoURL:photo})
          navigate(from, { replace: true });
         }).catch((error) => {
          // An error occurred
          console.log(error.massage)
          setUser(user)
        });
      })
      .catch(error => {
        const errorCode = error.code;
        const errorMessage = error.message;
      })
  }

  const handleGoogleLogin = () => {
    signinGoogle()
      .then(result => {
        navigate(from, { replace: true });
      })
      .catch(error => {
        console.error("Google login failed", error);
      });
  };


  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-gray-200 border my-20 p-8  space-y-3 rounded-xl dark:bg-gray-50 dark:text-gray-800">
        <h1 className="text-2xl font-bold text-center">Register</h1>
        <form onSubmit={handleRegister} noValidate="" action="" className="space-y-6">
          <div className="space-y-1 text-sm">
          <label htmlFor="name" className="block dark:text-gray-600">
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="enter your name"
              className="w-full px-4 py-3 rounded-md border dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800 focus:dark:border-violet-600"
            />
          </div>
          <div className="space-y-1 text-sm">
          <label htmlFor="photo" className="block dark:text-gray-600">
              Photo
            </label>
            <input
              type="text"
              name="photo"
              id="photo"
              placeholder="enter your photo"
              className="w-full px-4 py-3 rounded-md border dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800 focus:dark:border-violet-600"
            />
          </div>
          <div className="space-y-1 text-sm">
          <label htmlFor="email" className="block dark:text-gray-600">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="enter your email"
              className="w-full px-4 py-3 rounded-md border dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800 focus:dark:border-violet-600"
            />
          </div>
          <div className="space-y-1 text-sm">
            <label htmlFor="password" className="block dark:text-gray-600">
              Password
            </label>
            <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        id="password"
                        placeholder="Password"
                        className="w-full px-4 py-3 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800 focus:dark:border-violet-600"
                      />
                      <button
                      type="button"
                      onClick={togglePassword}
                      className="absolute text-2xl right-2 top-3  text-gray-600">
                        {showPassword ? <FaEyeSlash/> : <FaEye/>}
                      </button>
                      </div>
            <div className="flex justify-end text-xs dark:text-gray-600">
              <a rel="noopener noreferrer" href="#">
                Forgot Password?
              </a>
            </div>
          </div>
          <button type='submit' className="btn btn-accent block w-full p-3 text-center rounded-sm dark:text-gray-50 dark:bg-violet-600">
            Register Now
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
          <button onClick={handleGoogleLogin} aria-label="Log in with Google" className="p-3 rounded-sm">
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
        Already have an account? 
           <Link to={'/login'} className="underline dark:text-gray-800 " > Log in </Link>
        </p>
      </div>
  )
}

export default Register