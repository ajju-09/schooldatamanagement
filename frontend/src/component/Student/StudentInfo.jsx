import React, { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/api";
import toast from "react-hot-toast";
import Loading from "../Loading";
import Verified from "../Verified";
const StudentInfo = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAllStudentData = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(API_PATHS.STUDENT.GET_ALL_STUDENT);
      const result = res.data.student;
      setData(result);
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllStudentData();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen w-full p-8">
      <div className="overflow-x-auto shadow-xl/50 shadow-[#B153D7] border border-[#372655] rounded-2xl">
        <table className="w-full border-collapse text-sm md:text-base">
          <thead>
            <tr className="text-center border-b border-[#372655] bg-[#300948]">
              <th className="p-3">Gr No</th>
              <th className="p-3">Name</th>
              <th className="p-3">Last Name</th>
              <th className="p-3">DOB</th>
              <th className="p-3">Age</th>
              <th className="p-3">Gender</th>
              <th className="p-3">Class</th>
              <th className="p-3">Contact</th>
              <th className="p-3">IsVerified</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((item) => (
                <tr className="text-center border-b border-[#372655] hover:bg-[#1e0b2a] cursor-pointer" key={item._id}>
                  <td className="p-3">{item.gr_no}</td>
                  <td className="p-3">{item.stu_name}</td>
                  <td className="p-3">{item.stu_last_name}</td>
                  <td className="p-3">
                    {new Date(item.stu_dob).toLocaleDateString()}
                  </td>
                  <td className="p-3">{item.stu_age}</td>
                  <td className="p-3">{item.stu_gender}</td>
                  <td className="p-3">{item.stu_class}</td>
                  <td className="p-3">{item.stu_phonenumber}</td>
                  <td className="p-3"><Verified /></td>
                </tr>
              ))
            ) : (
             
                <td className="text-center text-2xl border h-100" colSpan="8">
                  No Students Found
                </td>
        
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentInfo;
