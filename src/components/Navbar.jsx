import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthContext";
import { FaBars, FaTimes } from "react-icons/fa";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        toast.success("Signed out successfully");
        navigate("/login");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const menuItems = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? "text-violet-600 font-bold underline" : "hover:text-violet-600"
        }
      >
        Home
      </NavLink>
      {/* <NavLink
        to="/events"
        className={({ isActive }) =>
          isActive ? "text-violet-600 font-bold underline" : "hover:text-violet-600"
        }
      >
        Events
      </NavLink> */}
      <NavLink
        to="/about"
        className={({ isActive }) =>
          isActive ? "text-violet-600 font-bold underline" : "hover:text-violet-600"
        }
      >
        About
      </NavLink>
      <NavLink
        to="/contact"
        className={({ isActive }) =>
          isActive ? "text-violet-600 font-bold underline" : "hover:text-violet-600"
        }
      >
        Contact
      </NavLink>
    </>
  );

  return (
    <header className="p-4 border-b shadow-sm bg-white z-10 sticky top-0">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-violet-700">
          Eventoria
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex gap-6 items-center">{menuItems}</nav>

        {/* User & Auth */}
        <div className="hidden lg:flex items-center gap-4">
          {user ? (
            <>
              <div className="relative group">
                <img
                  onClick={() => navigate("/profile")}
                  className="border size-8 rounded-full cursor-pointer"
                  src={user?.photoURL}
                  alt="user"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute w-24 -left-6 top-10 hidden group-hover:block bg-black text-white text-xs px-2 py-1 rounded">
                  {user?.displayName || "User"}
                </div>
              </div>
              <button onClick={handleSignOut} className="btn btn-sm btn-outline">
                Sign out
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-sm btn-primary">
              Log In
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-2xl"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="lg:hidden px-4 py-2 space-y-2 bg-white shadow-md">
          <nav className="flex flex-col gap-2">{menuItems}</nav>
          {user ? (
            <div className="flex items-center gap-2 mt-2">
              <img
                onClick={() => navigate("/profile")}
                className="border size-8 rounded-full cursor-pointer"
                src={user?.photoURL}
                alt="user"
              />
              <span className="text-sm">{user?.displayName}</span>
              <button
                onClick={handleSignOut}
                className="btn btn-sm btn-outline ml-auto"
              >
                Sign out
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-sm btn-primary w-full mt-2">
              Log In
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
