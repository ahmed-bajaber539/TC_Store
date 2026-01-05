import axios from "axios";
import { baseURL } from "./Api";
import Cookies from "universal-cookie";

const cookie = Cookies();
const token = cookie.get("tc");
export const Axios = axios.create({
  baseURL: { baseURL },
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
