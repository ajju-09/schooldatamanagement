import React from "react";
import dashbord from "../assets/images/dashboard.jpg";

const AuthLayout = ({ children }) => {
  return (
    <div className="h-screen w-screen grid grid-cols-2 ">
      <div className="flex items-center justify-center bg-linear-to-t from-[#a18cd1] to-[#fbc2eb]">
        {children}
      </div>

      <div className="">
        <div className="h-[15%] w-full flex items-center justify-center bg-radial from-[#EEAECA] to-[#94BBE9]">
          <h2 className="font-semibold text-4xl uppercase shadow-2xl shadow-black ">
            School Data Management
          </h2>
        </div>

        <div className="h-[85%] w-full bg-radial from-[#EEAECA] to-[#94BBE9] flex items-center justify-center">
          <img src={dashbord} alt="img" className="bg-center bg-cover" />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
