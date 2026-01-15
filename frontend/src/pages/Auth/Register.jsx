import React, { useState } from "react";
import AuthLayout from "../../layout/AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/api";
import toast from "react-hot-toast";
import { isPasswordLengthValid, isValidEmail } from "../../utils/helper";
import Loading from "../../component/Loading";
import uploadImage from "../../utils/uploadImage";

const Register = () => {
  const [uid, setUid] = useState("");
  const [schoolname, setSchool] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [schooltype, setSchooltype] = useState("");
  const [address, setAddess] = useState("");
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleImage = async (e) => {
    setLoading(true);
    const image = e.target.files[0];

    if (image) {
      setFile(image);
      const imageRes = await uploadImage(image);
      setImageUrl(imageRes.url);
      toast.success("Image Uploaded successfully");
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!uid && uid.length === 0) {
      toast.error("School UID number is required");
    }
    if (!schoolname && schoolname.length === 0) {
      toast.error("School name is required");
    }

    if (!isValidEmail(email)) {
      toast.error("Enter valid Email");
    }
    if (!password && password.length === 0) {
      toast.error("Password is required");
    }

    if (!isPasswordLengthValid(password)) {
      toast.error("Password should me min 5 characters");
    }

    if (!schooltype && schooltype.length === 0) {
      toast.error("Select school type");
    }

    if (!address && address.length === 0) {
      toast.error("School address is required");
    }

    if (!file && file.length === 0) {
      toast.error("Avatar file is required");
    }


    try {
      setLoading(true);
      const res = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        uid,
        schoolname,
        email,
        password,
        schooltype,
        address,
        imageUrl: imageUrl
      });

      const { token, success } = res.data;

      if (token) {
        localStorage.setItem("token", token);
        toast.success("School registered successfully");
        navigate("/modules");
        setLoading(false);
      }

      if (success === false) {
        toast.error("This UID is already registred");
        navigate("/login");
        setLoading(false);
      }
    } catch (error) {
      console.log(error.message);
      setLoading(false);
    }
  };

  const handleReset = () => {
    setUid("");
    setSchool("");
    setEmail("");
    setSchooltype("");
    setPassword("");
    setAddess("");
    setFile(null);
    setImageUrl(null);
  }

  if (loading) {
    return <Loading />;
  }

  return (
    <AuthLayout>
      <div className="w-screen h-screen flex items-center justify-center">
        <div className="border-2 rounded-2xl h-auto w-2/3 px-2 py-2 grid grid-cols-1 gap-2 bg-[#4988C4] shadow-2xl shadow-[#BDE8F5]">
          <p className="text-center mx-1 my-1 px-1 py-1 font-semibold text-3xl">
            Register Your School
          </p>

          <form onSubmit={handleSubmit}>
            <div className="w-full h-auto grid grid-cols-1 gap-2 mt-2">
              <div className="grid grid-cols-1 gap-2">
                <div className="grid grid-cols-1">
                  <label htmlFor="uid" className="px-2">
                    UID
                  </label>
                  <input
                    type="number"
                    placeholder="Enter school uid number"
                    name="uid"
                    className="px-2 mx-1 bg-[#BDE8F5] h-8 rounded-lg focus:outline-3 focus:outline-[#9929EA]"
                    value={uid}
                    onChange={(e) => setUid(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1">
                  <label htmlFor="schoolname" className="px-2">
                    School Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter school name"
                    name="schoolname"
                    className="px-2 bg-[#BDE8F5] h-8 rounded-lg mx-1 focus:outline-3 focus:outline-[#9929EA]"
                    value={schoolname}
                    onChange={(e) => setSchool(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1">
                  <label htmlFor="email" className="px-2">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Enter school email id"
                    name="email"
                    className="px-2 bg-[#BDE8F5] h-8 rounded-lg mx-1 focus:outline-3 focus:outline-[#9929EA]"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {" "}
                <div>
                  <label htmlFor="password" className="px-2">
                    Password
                  </label>
                  <input
                    type="password"
                    placeholder="Enter school password"
                    name="password"
                    className="px-2 bg-[#BDE8F5] h-8 rounded-lg mx-1 focus:outline-3 focus:outline-[#9929EA]"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="grid px-1">
                  <div>
                    <input
                      type="radio"
                      name="private"
                      id="private"
                      className="mx-2"
                      value="private"
                      checked={schooltype === "private"}
                      onChange={(e) => setSchooltype(e.target.value)}
                    />
                    <label htmlFor="private">Private</label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      name="semigov"
                      id="semigov"
                      className="mx-2"
                      value="semi-govenment"
                      checked={schooltype === "semi-govenment"}
                      onChange={(e) => setSchooltype(e.target.value)}
                    />
                    <label htmlFor="semigov">Semi-Govenment</label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      name="gov"
                      id="gov"
                      className="mx-2"
                      value="government"
                      checked={schooltype === "government"}
                      onChange={(e) => setSchooltype(e.target.value)}
                    />
                    <label htmlFor="gov">Government</label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1">
                <label htmlFor="address" className="mx-1">
                  School Address
                </label>
                <textarea
                  name="address"
                  autoCorrect="on"
                  maxLength={200}
                  cols="30"
                  placeholder="Enter your school address"
                  className="p-1 mx-1 text-black focus:outline-3 focus:outline-[#9929EA] bg-[#BDE8F5] rounded-lg text-md"
                  value={address}
                  onChange={(e) => setAddess(e.target.value)}
                ></textarea>
              </div>

              <div className="grid grid-cols-1 gap-1">
                <label htmlFor="avatar" className="px-1">
                  Upload School Avatar
                </label>
                <div className="flex">
                  <input
                    type="file"
                    accept="image/*"
                    name="avatar"
                    className="px-2 mx-1 mb-2 py-1 outline-none bg-[#BDE8F5] rounded-lg font-semibold w-50 cursor-pointer hover:border-black border-2 border-transparent"
                    onChange={handleImage}
                  />
                  {imageUrl && (
                    <Link to={imageUrl} target="_blank">
                      <p className="bg-green-600 mx-1 px-2 py-1 border-2 rounded-lg text-md font-bold">
                        Image Preview
                      </p>
                    </Link>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 px-1 py-1 mx-1 mb-1">
                <button
                  className="bg-green-400 border-2 border-black text-lg h-10 rounded-xl font-semibold cursor-pointer"
                  type="submit"
                >
                  Submit
                </button>
                <button
                  className="bg-[#0D4715] text-white border-2 border-black rounded-xl font-semibold cursor-pointer"
                  type="reset"
                  onClick={handleReset}
                >
                  Reset
                </button>
              </div>
              <p className="px-2 py-2 text-center mb-3">
                If school is already registered then{" "}
                <Link to="/login" className="underline text-yellow-400 ">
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

export default Register;
