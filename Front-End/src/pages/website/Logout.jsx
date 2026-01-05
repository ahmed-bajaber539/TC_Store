import axios from "axios";
import { baseURL, logout } from "../../Api/Api";
import Cookies from "universal-cookie";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const cookies = new Cookies();
  const token = cookies.get("tc");
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await axios.get(`${baseURL}/api/${logout}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      cookies.remove("tc", { path: "/" });
      navigate("/login", { replace: true });
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  }

  return (
    <button
      className="w-1/2 rounded-lg bg-blue-600 py-3 text-white font-semibold hover:bg-blue-700 transition-colors duration-200"
      onClick={handleLogout}
    >
      Logout
    </button>
  );
}
