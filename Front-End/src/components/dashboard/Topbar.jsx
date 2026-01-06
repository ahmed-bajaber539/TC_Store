import { useState, useEffect } from "react";
import Logout from "../../pages/website/Logout";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faBell,
  faUserCircle,
} from "@fortawesome/free-solid-svg-icons";
import Axios from "axios";
import { USER, baseURL } from "../../Api/Api";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";

export default function Topbar({ toggleSidebar }) {
  const [name, setName] = useState("");

  const navigate = useNavigate();
  const cookies = new Cookies();
  const token = cookies.get("tc");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    Axios.get(`${baseURL}/api/${USER}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        setName(res.data.name);
      })
      .catch((err) => {
        cookies.remove("tc");
        navigate("/login", { replace: true });
      });
  }, []);

  return (
    <header className="flex items-center justify-between bg-white shadow px-6 h-16">
      {/* ايقونة المنيو */}
      <button
        onClick={toggleSidebar}
        className="text-gray-700 lg:hidden focus:outline-none"
      >
        <FontAwesomeIcon icon={faBars} size="lg" />
      </button>

      {/* العنوان */}
      <div className="text-xl font-semibold text-blue-800">Dashboard</div>

      {/*عرض الاسم */}
      <h2 className="text-gray-600 font-bold hidden sm:block">
        {name} <span> , حياك </span>{" "}
      </h2>

      {/* ايقونات */}
      <div className="flex items-center space-x-4">
        <Logout />

        <button className="relative text-gray-700 hover:text-blue-900 mx-2">
          <FontAwesomeIcon icon={faBell} size="lg" />
          <span className="absolute top-0 right-0 block w-2 h-2 rounded-full bg-red-500 ring-1 ring-white"></span>
        </button>

        <button className="flex items-center text-gray-700 hover:text-blue-900">
          <FontAwesomeIcon icon={faUserCircle} size="2x" />
        </button>
      </div>
    </header>
  );
}
