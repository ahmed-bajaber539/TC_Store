import "./index.css";
import { Route, Routes } from "react-router-dom";
import Homepage from "./pages/website/Homepage.jsx";
import Login from "./pages/website/Login.jsx";
import Register from "./pages/website/Register.jsx";
import Users from "./pages/dashboard/User.jsx";
import Dashboard from "./pages/dashboard/Dashboard.jsx";
import Auth from "./pages/Au.jsx";
import Usex from "./pages/dashboard/Usex.jsx";
import Adduser from "./pages/dashboard/adduser.jsx";

export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Homepage />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route element={<Auth />}>
          <Route path="/dashboard" element={<Dashboard />}>
            <Route path="users" element={<Users />} />
            <Route path="users/add" element={<Adduser />} />
            <Route path="users/:id" element={<Usex />} />
          </Route>
        </Route>
      </Routes>
    </div>
  );
}
