import React, { useEffect } from "react";
import Navbar from "../../component/Home/Navbar";
import { Link } from "react-router-dom";

const Modules = () => {


  return (
    <div className="bg-linear-to-r from-[#171515] to-[#121B67] h-screen">
      <Navbar />

      <div className="flex items-center justify-center h-150">
        <div className="h-2/3 w-1/2 border-2 border-white rounded-2xl flex flex-col items-center justify-center shadow-xl/30 shadow-[#00F7FF]">
          <h1 className="md:text-4xl text-2xl font-extrabold relative -top-10 bg-linear-to-r from-[#FFD8DF] to-[#F0FFDF] bg-clip-text text-transparent">
            Select Module
          </h1>
          <div className="w-full grid grid-cols-1 gap-5">
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/studentmodule"
                className="px-2 py-2 text-center text-lg bg-[#FF6C0C] border-2 hover:border-white mx-4 my-4 rounded-lg shadow-2xl shadow-[#FFD93D] cursor-pointer hover:text-white"
              >
                <button className="cursor-pointer">Student Module</button>
              </Link>
              <Link
                to="/facultymodule"
                className="px-2 py-2 text-center text-lg bg-[#FF6C0C] border-2 hover:border-white  mx-4 my-4 rounded-lg cursor-pointer hover:text-white shadow-2xl shadow-[#FFD93D]"
              >
                <button className="cursor-pointer">Faculty Module</button>
              </Link>
            </div>

            <div className="flex items-center justify-center w-full">
              <Link
                to="/schoolmodule"
                className="px-2 py-2 text-center text-lg bg-[#FF6C0C] border-2 hover:border-white bmx-2 my-2 cursor-pointer hover:text-white shadow-2xl shadow-[#FFD93D] w-1/2 rounded-lg"
              >
                {" "}
                <button className="cursor-pointer">School Details</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modules;
