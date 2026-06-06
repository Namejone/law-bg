import React from "react";
import logo from "/logo.svg";
import { Link, NavLink } from "react-router";

export const Links = (
  <>
    <li>
      <NavLink
        className={({ isActive }) => `${isActive ? " text-[#0EA106]" : ""}`}
        to={"/"}
      >
        Home
      </NavLink>
    </li>
    <li>
      <NavLink
        className={({ isActive }) => `${isActive ? " text-[#0EA106]" : ""}`}
        to={"/mybookings"}
      >
        My-Bookings
      </NavLink>
    </li>
    <li>
      <NavLink
        className={({ isActive }) => `${isActive ? " text-[#0EA106]" : ""}`}
        to={"/blogs"}
      >
        Blogs
      </NavLink>
    </li>
    <li>
      <NavLink
        className={({ isActive }) => `${isActive ? " text-[#0EA106]" : ""}`}
        to={"/contactus"}
      >
        Contact Us
      </NavLink>
    </li>
  </>
);

const Header = () => {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="container">
        <div className="max-lg:collapse">
          <input id="navbar-1-toggle" className="peer hidden" type="checkbox" />
          <label
            htmlFor="navbar-1-toggle"
            className="fixed inset-0 hidden max-lg:peer-checked:block"
          ></label>
          <div className="collapse-title navbar">
            <div className="navbar-start">
              <label
                htmlFor="navbar-1-toggle"
                className="btn btn-ghost lg:hidden"
              >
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
              </label>
              <a href="">
                <img src={logo} alt="logo" />
              </a>
            </div>
            <div className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal px-1">{Links}</ul>
            </div>
            <div className="navbar-end">
              <button className="btn bg-[#0EA106] text-white rounded-4xl">
                Contact Now
              </button>
            </div>
          </div>

          <div className="collapse-content lg:hidden z-1">
            <ul className="menu">{Links}</ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
