import React from "react";
import hero from "../../assets/images/hero.png";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="relative w-full h-screen">
      <div className="absolute inset-0 bg-cover bg-center">
        <img
          src={hero}
          alt="hero-img"
          className="object-cover opacity-30 -skew-y-5"
        />
      </div>

      <div className="h-screen w-full flex flex-col justify-center items-center gap-5 relative z-10 bg-blue-100/50">
        <h2
          className="font-extrabold text-5xl
      "
        >
          Manage Your School Data
        </h2>
        <div className="grid grid-cols-1 gap-3 h-15 w-80 my-3 text-lg font-medium">
          <div className="flex justify-between items-center">
            <Link to="/login">
              <button className="h-12 w-35 btn">Login</button>
            </Link>
            <Link to="/register">
              <button className="h-12 w-35 btn2">Register</button>
            </Link>
          </div>
          <div className="flex items-center justify-center"> 
            <Link to='/check' className="px-2 py-2 bg-amber-400 rounded-lg border-2 hover:scale-105">Login For All Modules</Link>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center font-bold mt-6">
          <p className="text-md px-2">
            If your school is not registered then register first.
          </p>
          <p className="text-md px-2 ">
            Remember your <span className="text-violet-600">SCHOOL UID</span>,{" "}
            <span className="text-violet-600">EMAIL</span> and{" "}
            <span className="text-violet-600">PASSWORD</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
