import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome, faUser } from "@fortawesome/free-solid-svg-icons";

export default function Sidebar({ sidebarOpen, toggleSidebar }) {
  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-auto
      `}
    >
      {/* Header */}
      <div className="p-6 text-2xl  border-b ">لوحة التحكم</div>

      {/* Nav */}
      <nav className="p-4 space-y-2">
        <NavLink
          to=""
          end
          className={({ isActive }) =>
            `flex items-center px-4 py-2 rounded ${
              isActive ? "bg-blue-600" : "hover:bg-slate-700"
            }`
          }
        >
          <FontAwesomeIcon icon={faHome} className="mr-3" />
          Dashboard
        </NavLink>

        <NavLink
          to="users"
          className={({ isActive }) =>
            `flex items-center px-4 py-2 rounded ${
              isActive ? "bg-blue-600" : "hover:bg-slate-700"
            }`
          }
        >
          <FontAwesomeIcon icon={faUser} className="mr-3" />
          Users
        </NavLink>
      </nav>
    </aside>
  );
}
