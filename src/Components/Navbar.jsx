import React, { use, useState } from "react";
import { NavLink } from "react-router";
import { GiTreeBranch } from "react-icons/gi";
import Usericon from "../assets/user.png";
import { AuthContext } from "../Context/AuthContext";

const Navbar = () => {
  const { user, logOutUser } = use(AuthContext);
  const [showLogout, setShowLogout] = useState(false);

  const toggleLogout = () => {
    setShowLogout(!showLogout);
  };

  const links = (
    <>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/explore" className="mx-5">
        Explore Gardeners
      </NavLink>
      <NavLink to="/browsetipstable">Browse Tips</NavLink>
      {user && (
        <>
          <NavLink to="/mytips" className="mx-4">
            My Tips
          </NavLink>
          <NavLink to="/sharegarden" className="mx-2">
            Share GardenTips
          </NavLink>
        </>
      )}
    </>
  );

  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <div className="flex gap-2 items-center">
            <GiTreeBranch size={40} />
            <h1 className="text-2xl font-semibold font-serif">GreenNest</h1>
          </div>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div></div>

        <div className="navbar-end flex gap-2 relative">
          {user ? (
            <div className="relative">
              <div
                className="tooltip tooltip-bottom cursor-pointer"
                data-tip={user?.displayName}
                onClick={toggleLogout}
              >
                <img
                  src={`${user?.photoURL || Usericon}`}
                  className="w-[40px] h-[40px] rounded-full object-cover"
                />
              </div>

              {showLogout && (
                <button
                  onClick={() => {
                    logOutUser();
                    setShowLogout(false);
                  }}
                  className="absolute right-0 mt-2 btn btn-sm z-10"
                >
                  LogOut
                </button>
              )}
            </div>
          ) : (
            <div>
              <NavLink className="btn mr-2" to="/register">
                Register
              </NavLink>
              <NavLink className="btn mr-2" to="/login">
                Login
              </NavLink>
            </div>
          )}
        </div>
        <div>
        
        </div>
      </div>
    </div>
  );
};

export default Navbar;
