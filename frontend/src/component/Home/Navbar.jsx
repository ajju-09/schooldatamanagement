import React from "react";
import logo from "../../assets/images/logo.jpg";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="py-2 flex flex-row h-18 w-screen bg-linear-to-r from-[#1CB5E0] to-[#000851]">
      <div className="mx-3 flex items-center gap-2 basis-1/2">
        <div className="h-14 border-r-2 border-black flex items-center">
          <img
            src={logo}
            alt="logo"
            className="p-2 m-2 h-16 w-16 rounded-full object-cover object-center"
          />
        </div>
        <Link to="/" className="font-semibold text-xl ">
          <p>School Data Management</p>
        </Link>
      </div>

      <div className="basis-1/2 flex justify-evenly items-center text-white">
        <p>Home</p>
        <p>About Us</p>
        <p>Contact Us</p>
      </div>
    </div>
  );
};

export default Navbar;
