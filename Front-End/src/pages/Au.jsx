import axios from "axios";
import { useEffect, useState } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import { baseURL, USER } from "../Api/Api";
import Loading from "../components/website/Loading";
import Err403 from "./dashboard/403";

export default function Auth({ allowedRole }) {
  const cookies = new Cookies();
  const token = cookies.get("tc");
  const [user, setUser] = useState(undefined);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) return;

    axios
      .get(`${baseURL}/api/${USER}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data))
      .catch(() => navigate("/login", { replace: true }));
  }, [token, navigate]);

  if (!token) return <Navigate to="/login" replace />;

  if (user === undefined) return <Loading message=" عاين بنتاكد" />;

  return allowedRole.includes(user.role) ? <Outlet /> : <Err403 />;
}
