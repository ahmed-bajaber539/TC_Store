import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faBell,
  faUserCircle,
} from "@fortawesome/free-solid-svg-icons";

export default function Topbar({ toggleSidebar }) {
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

      {/* ايفونات */}
      <div className="flex items-center space-x-4">
        <button className="relative text-gray-700 hover:text-blue-900">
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
