import Cookies from "universal-cookie";
import { Outlet, Navigate } from "react-router-dom";

export default function Requirback() {
  const cookies = new Cookies();
  const token = cookies.get("tc");

  return token ? <Navigate to="/" replace /> : <Outlet />;
}
