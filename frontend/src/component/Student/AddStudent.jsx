import React, { useState } from "react";
import toast from "react-hot-toast";
const AddStudent = () => {
  const [grno, setGrno] = useState("");
  const [stuClass, setStuClass] = useState("");
  const [addmissionDate, setAddmissionDate] = useState("");
  const [name, setName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [age, setAge] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [gender, setGender] = useState("");
  const [active, setActive] = useState("");
  const [address, setAddress] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!grno || grno.length === 0) {
      toast.error("Gr No required");
    }
    if (!stuClass || stuClass.length === 0) {
      toast.error("Class is required");
    }
    if (!addmissionDate || addmissionDate.length === 0) {
      toast.error("Addmission date required");
    }
    if (!name || name.length === 0) {
      toast.error("Student name required");
    }
    if (!lastName || lastName.length === 0) {
      toast.error("Surename required");
    }
    if (!middleName || middleName.length === 0) {
      toast.error("Middle name required");
    }
    if (!dob || dob.length === 0) {
      toast.error("Date of Birth required");
    }
    if (!phoneNumber || phoneNumber.length === 0) {
      toast.error("Contact no required");
    }
    if (!gender || gender.length === 0) {
      toast.error("Gender required");
    }
    if (!active || active.length === 0) {
      toast.error("Active or not required");
    }
    if (!address || address.length === 0) {
      toast.error("Address is required");
    }

    console.log(grno, stuClass, addmissionDate, name, middleName, lastName, dob, phoneNumber, gender, active, address);

    try {
      setLoading(true);

    } catch (error) {}
  };

  return (
    <div className="min-h-screen w-full p-8">
      <h2 className="text-center mb-4 text-3xl font-semibold">
        Enter Student Details...
      </h2>
      <div className="border-2 border-[#08CB00] h-auto w-full rounded-2xl p-2 shadow-xl/30 shadow-[#08CB00]">
        <form onSubmit={handleSubmit}>
          <div className="grid gap-2">
            <div className="grid grid-cols-3">
              <div className="grid m-2 px-2 py-1 gap-1">
                <label htmlFor="grno">Gr No.</label>
                <input
                  type="number"
                  placeholder="Enter Gr No."
                  name="grno"
                  id="grno"
                  className="p-2 rounded bg-[#24153d] focus:outline-2 focus:outline-[#26CCC2]"
                  value={grno}
                  onChange={(e) => setGrno(e.target.value)}
                />
              </div>
              <div className="grid m-2 px-2 py-1 gap-1">
                <label htmlFor="class">Class</label>
                <input
                  type="number"
                  placeholder="Enter Class"
                  name="class"
                  id="class"
                  className="p-2 rounded bg-[#24153d] focus:outline-2 focus:outline-[#26CCC2]"
                  value={stuClass}
                  onChange={(e) => setStuClass(e.target.value)}
                />
              </div>
              <div className="grid m-2 px-2 py-1 gap-1">
                <label htmlFor="addmission">Addmission Date</label>
                <input
                  type="date"
                  name="addmission"
                  id="addmission"
                  className="p-2 rounded bg-[#24153d] focus:outline-2 focus:outline-[#26CCC2]"
                  value={addmissionDate}
                  onChange={(e) => setAddmissionDate(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-3">
              <div className="grid m-2 px-2 py-1 gap-1">
                <label htmlFor="first">First Name</label>
                <input
                  type="text"
                  placeholder="Enter student first name"
                  name="first"
                  id="first"
                  className="p-2 rounded bg-[#24153d] focus:outline-2 focus:outline-[#26CCC2]"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="grid m-2 px-2 py-1 gap-1">
                <label htmlFor="middle">Middle Name</label>
                <input
                  type="text"
                  placeholder="Enter student middle name"
                  name="middle"
                  id="middle"
                  className="p-2 rounded bg-[#24153d] focus:outline-2 focus:outline-[#26CCC2]"
                  value={middleName}
                  onChange={(e) => setMiddleName(e.target.value)}
                />
              </div>
              <div className="grid m-2 px-2 py-1 gap-1">
                <label htmlFor="last">Last Name</label>
                <input
                  type="text"
                  placeholder="Enter student last name"
                  name="last"
                  id="last"
                  className="p-2 rounded bg-[#24153d] focus:outline-2 focus:outline-[#26CCC2]"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-3">
              <div className="grid m-2 px-2 py-1 gap-1">
                <label htmlFor="dob">Date Of Birth</label>
                <input
                  type="date"
                  name="dob"
                  id="dob"
                  className="p-2 rounded bg-[#24153d] focus:outline-2 focus:outline-[#26CCC2]"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                />
              </div>
              <div className="grid m-2 px-2 py-1 gap-1">
                <label htmlFor="age">Age</label>
                <input
                  type="number"
                  name="age"
                  id="age"
                  className="p-2 rounded bg-[#24153d] focus:outline-2 focus:outline-[#26CCC2]"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </div>
              <div className="grid m-2 px-2 py-1 gap-1">
                <label htmlFor="phone">Contact No.</label>
                <input
                  type="tel"
                  placeholder="Enter parent mobile no."
                  name="phone"
                  id="phone"
                  className="p-2 rounded bg-[#24153d] focus:outline-2 focus:outline-[#26CCC2]"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 h-20">
              <div className="m-2 px-2 py-1 border-2 border-[#26CCC2] rounded-2xl bg-[#24153d] flex items-center justify-evenly">
                <p className="text-lg font-bold">Gender :</p>
                <div className="text-lg">
                  <input
                    type="radio"
                    name="boy"
                    id="boy"
                    className="p-2 rounded bg-[#24153d] cursor-pointer"
                    value="boy"
                    checked={gender === "boy"}
                    onChange={(e) => setGender(e.target.value)}
                  />
                  <label htmlFor="boy" className="mx-2">
                    Boy
                  </label>
                </div>
                <div className="text-lg">
                  <input
                    type="radio"
                    name="girl"
                    id="girl"
                    className="outline-none p-2 rounded bg-[#24153d] cursor-pointer"
                    value="girl"
                    checked={gender === "girl"}
                    onChange={(e) => setGender(e.target.value)}
                  />
                  <label htmlFor="girl" className="mx-2">
                    Girl
                  </label>
                </div>
              </div>

              <div className="m-2 px-2 py-1 border-2 border-[#26CCC2] rounded-2xl bg-[#24153d] flex items-center justify-evenly">
                <p className="text-lg font-bold">Is_Studing :</p>
                <div className="text-lg">
                  <input
                    type="radio"
                    name="yes"
                    id="yes"
                    className="p-2 rounded bg-[#24153d] cursor-pointer"
                    value="yes"
                    checked={active === "yes"}
                    onChange={(e) => setActive(e.target.value)}
                  />
                  <label htmlFor="yes" className="mx-2">
                    Yes
                  </label>
                </div>
                <div className="text-lg">
                  <input
                    type="radio"
                    name="no"
                    id="no"
                    className="outline-none p-2 rounded bg-[#24153d] cursor-pointer"
                    value="no"
                    checked={active === "no"}
                    onChange={(e) => setActive(e.target.value)}
                  />
                  <label htmlFor="no" className="mx-2">
                    No
                  </label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2">
              <div className="grid m-2 px-2 py-1 gap-1">
                <label htmlFor="dob">Student Address</label>
                <textarea
                  name="address"
                  autoCorrect="on"
                  maxLength={200}
                  cols="30"
                  id="address"
                  placeholder="Enter student address"
                  className="border-2 outline-none rounded-lg border-[#26CCC2] p-2 mb-2"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                ></textarea>
              </div>
              <div className="grid m-2 px-2 py-1">
                <label htmlFor="age">Upload Student Image</label>
                <input
                  type="file"
                  name="age"
                  id="age"
                  className="p-2 rounded bg-[#24153d] focus:outline-2 focus:outline-[#26CCC2] mb-5 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-2">
              <div className="grid m-2">
                <button
                  type="submit"
                  className="px-2 py-2 rounded-2xl cursor-pointer bg-green-500 text-lg font-semibold text-black border-2 hover:border-green-500 hover:text-white hover:bg-transparent"
                >
                  Submit
                </button>
              </div>
              <div className="grid m-2">
                <button
                  type="submit"
                  className="px-2 py-2 rounded-2xl cursor-pointer text-lg font-semibold border-2 border-green-500 hover:text-black hover:bg-green-500"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudent;
