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
import Selellers from "./pages/dashboard/Seller.jsx";

import Exrr404 from "./pages/dashboard/404.jsx";
import Requirback from "./pages/dashboard/Rb.jsx";

export default function App() {
  return (
    <div>
      <Routes>
        {/* Public Routes - الصفحات العامة */}
        <Route path="/" element={<Homepage />}></Route>
        <Route element={<Requirback />}>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/register" element={<Register />}></Route>
        </Route>
        {/* Protected Routes - الصفحات المحمية */}
        <Route element={<Auth allowedRole={["1995", "2002"]} />}>
          <Route path="/dashboard" element={<Dashboard />}>
            <Route element={<Auth allowedRole={["1995"]} />}>
              <Route path="users" element={<Users />} />
              <Route path="users/add" element={<Adduser />} />
              <Route path="users/:id" element={<Usex />} />
            </Route>

            <Route element={<Auth allowedRole={["1995", "2002"]} />}>
              <Route path="sellers" element={<Selellers />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<Exrr404 />} />
      </Routes>
    </div>
  );
}
