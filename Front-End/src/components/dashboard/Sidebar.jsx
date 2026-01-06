import { NavLink, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faUser,
  faMoneyCheckDollar,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import Axios from "axios";
import { USER, baseURL } from "../../Api/Api";
import Cookies from "universal-cookie";

export default function Sidebar({ sidebarOpen }) {
  const [user, setUser] = useState("");
  const navigate = useNavigate();
  const cookies = new Cookies();
  const token = cookies.get("tc");

  useEffect(() => {
    Axios.get(`${baseURL}/api/${USER}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        setUser(res.data);
      })
      .catch(() => {
        navigate("/login", { replace: true });
      });
  }, []);

  const links = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: faHome,
      // يظهر للكل (أدمن، بائع، )
      role: ["1995", "2002"],
    },
    {
      name: "Users",
      path: "/dashboard/users",
      icon: faUser,
      // يظهر للأدمن فقط
      role: ["1995"],
    },
    {
      name: "Sellers",
      path: "/dashboard/sellers",
      icon: faMoneyCheckDollar,
      // يظهر للأدمن والبائع (تم تعديل كود البائع لـ 2002)
      role: ["1995", "2002"],
    },
  ];

  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-auto
      `}
    >
      <div className="p-6 text-2xl border-b border-slate-700 font-bold">
        لوحة التحكم
      </div>

      <nav className="p-4 space-y-2">
        {links.map((link, index) => {
          // التحقق من الصلاحية
          if (link.role.includes(user.role)) {
            return (
              <NavLink
                key={index}
                to={link.path}
                end={link.path === "/dashboard"}
                className={({ isActive }) =>
                  `flex items-center px-4 py-2 rounded transition-colors duration-200 ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <FontAwesomeIcon icon={link.icon} className="mr-3 w-5" />
                {link.name}
              </NavLink>
            );
          }
          return null;
        })}
      </nav>
    </aside>
  );
}
