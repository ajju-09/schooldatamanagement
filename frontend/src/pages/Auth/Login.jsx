import React, { useEffect, useState } from "react";
import AuthLayout from "../../layout/AuthLayout";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/api";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { RotatingLines } from "react-loader-spinner";
import Loading from "../../component/Loading";

const Login = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        identifier,
        password,
      });
      console.log(response);

      const { message, token } = response.data;

      if (token) {
        localStorage.setItem("token", token);
        navigate("/modules");
        setLoading(false);
        toast.success(message, {
          position: "top-center",
          duration: 3000,
        });
      }
    } catch (error) {
      console.log("Something went wrong", error.message);
      toast.error("Invalid credentails");
      setIdentifier("");
      setPassword("");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setIdentifier("");
    setPassword("");
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <AuthLayout>
      <div className="flex items-center justify-center w-screen h-screen relative">
        <div className="h-2/3 w-2/3 rounded-2xl border-2 border-black flex flex-col items-center bg-[#9B5DE0] shadow-2xl shadow-black">
          <p className="my-3 mx-2 p-2 text-3xl font-bold relative top-8 shadow-2xl shadow-orange-300">
            Login Your School
          </p>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 my-2 py-2 relative top-10 h-auto w-md">
              <div className="w-full grid">
                <label htmlFor="email" className="mx-2 text-md">
                  UID/Email
                </label>
                <input
                  type="text"
                  placeholder="Enter your UID or email"
                  name="email"
                  className="bg-green-300 px-2 py-2 rounded-xl text-black outline-2 outline-blue-500/50 my-1 mx-1"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
              </div>

              <div className="w-full grid">
                <label htmlFor="password" className="mx-2 text-md">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  name="password"
                  className="bg-green-300 px-2 py-2 rounded-xl text-black outline-2 outline-blue-500/50 my-1 mx-1"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="grid md:grid-cols-2 grid-cols-1 gap-2 my-2 w-full">
                <button
                  type="submit"
                  className="py-2 px-2 mx-1 bg-orange-400 rounded-xl text-lg border-2 border-black hover:border-orange-400 hover:bg-transparent cursor-pointer"
                >
                  Submit
                </button>
                <button
                  onClick={handleReset}
                  type="reset"
                  className="py-2 px-2 mx-1 border-2 rounded-xl text-lg border-orange-400 hover:bg-orange-400 hover:border-black cursor-pointer"
                >
                  Reset
                </button>
              </div>

              <p className="text-center p-1 m-1">
                If your school is not registered?{" "}
                <Link to="/register" className="underline text-yellow-400">
                  click here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
