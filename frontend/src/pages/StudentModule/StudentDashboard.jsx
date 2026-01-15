import React, { useEffect, useState } from "react";
import Student_Dashboard from "../../component/Student/Student_Dashboard";
import AddStudent from "../../component/Student/AddStudent";
import SearchStudent from "../../component/Student/SearchStudent";
import StudentInfo from "../../component/Student/StudentInfo";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/api";
import Loading from "../../component/Loading";
import { RxDashboard } from "react-icons/rx";
import { PiStudentBold } from "react-icons/pi";
import { IoMdPersonAdd } from "react-icons/io";
import { FaSearch } from "react-icons/fa";

const StudentDashboard = () => {
  const [activePage, setActivePage] = useState("dashboard");
  const [profileImage, setProfileImage] = useState(null);
  const [schoolName, setSchoolName] = useState("School Name");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(API_PATHS.AUTH.PROFILE);
      const result = res.data.data;
      setProfileImage(result.avatar);
      setSchoolName(result.schoolName);
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [profileImage, schoolName]);

  const items = [
    { name: "Dashboard", key: "dashboard", icon: <RxDashboard /> },
    { name: "Student Info", key: "studentinfo", icon: <PiStudentBold /> },
    { name: "Add Student", key: "addstudent", icon: <IoMdPersonAdd /> },
    { name: "Search Student", key: "searchstudent", icon: <FaSearch /> },
  ];

  const renderPage = () => {
    switch (activePage) {
      case "studentinfo":
        return <StudentInfo />;

      case "addstudent":
        return <AddStudent />;

      case "searchstudent":
        return <SearchStudent />;

      case "dashboard":
        return <Student_Dashboard />;

      default:
        return <Student_Dashboard />;
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="h-screen w-screen bg-[#0c0813] text-[#FFF2EF] flex">
      {/* side bar */}
      <div className="h-screen w-64 flex flex-col items-center justify-around bg-[#1d132f]">
        <div className="flex flex-col items-center justify-center w-full">
          <img
            src={profileImage}
            className="h-20 w-20 bg-white rounded-full bg-center m-4 object-cover ring-2 ring-[#FF0087] "
            alt="profile_img"
          />
          <h2 className="px-4 pb-4 text-lg text-center">{schoolName}</h2>
        </div>

        <div className="w-full space-y-8 text-sm">
          {items.map((item) => (
            <div
              key={item.key}
              onClick={() => setActivePage(item.key)}
              className={`p-2 mx-4 rounded-2xl cursor-pointer flex ${
                activePage === item.key ? "bg-[#3B0270]" : "hover:bg-[#5C3E94]"
              }`}
            >
              <div className="flex items-center justify-evenly space-x-5">
                <p className="p-1">{item.icon}</p>
                <p>{item.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full flex justify-center items-center">
          <button className="p-2 mx-2 text-[#DC143C] rounded-2xl w-50 flex items-center justify-around text-xl cursor-pointer hover:border-white hover:text-white border-2 border-[#DC143C]">
            Logout
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="#e3e3e3"
            >
              <path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" />
            </svg>
          </button>
        </div>
      </div>

      {/* main content */}
      <div className="flex-1">{renderPage()}</div>
    </div>
  );
};

export default StudentDashboard;
