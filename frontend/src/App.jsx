import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Home from "./pages/Home";
import "./App.css";
import Modules from "./pages/Module/Modules";
import StudentDashboard from "./pages/StudentModule/StudentDashboard"
import FacultyDashboard from "./pages/FacultyModule/FacultyDashboard"
import SchoolDashbord from "./pages/SchoolModule/SchoolDashbord"

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" exact element={<Login />} />
          <Route path="/register" exact element={<Register />} />
          <Route path="/check" exact element={<Check />} />
          <Route path="/modules" exact element={<Modules />} />
          <Route path="/studentmodule" exact element={<StudentDashboard /> } />
          <Route path="/facultymodule" exact element={<FacultyDashboard />} />
          <Route path="/schoolmodule" exact element={<SchoolDashbord />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;

const Check = () => {
  const isAuthenticated = !!localStorage.getItem('token');

  return isAuthenticated ?  <Navigate to='/modules' /> : <Navigate to='/login' />
}
