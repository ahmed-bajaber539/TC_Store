import { useState } from "react";
import axios from "axios";
import { baseURL, log } from "../../Api/Api";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import Loading from "../../components/website/Loading";

export default function Login() {
  const [form, setform] = useState({
    email: "",
    password: "",
  });
  // navigate
  const navigate = useNavigate();
  //دالة التغيير الفيم
  function handlechange(e) {
    setform({ ...form, [e.target.name]: e.target.value });
  }
  // cookies
  const cookies = new Cookies(null, { path: "/" });
  //err
  const [err, setErr] = useState("");

  //ارسال البيانات للسيرفر
  async function handlesubmit(e) {
    e.preventDefault();
    try {
      const res = await axios.post(`${baseURL}/api/${log}`, form);
      const token = res.data.token;
      cookies.set("tc", token);

      navigate("/dashboard");
    } catch (error) {
      if (error.response?.status === 422) {
        const errors = error.response.data.errors;
        setErr(
          errors?.email?.[0] || errors?.password?.[0] || "بيانات غير صحيحة"
        );
      } else {
        setErr("خطأ من السيرفر أو مشكلة اتصال");
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <form
        onSubmit={handlesubmit}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6"
      >
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-800">SI=ngn</h2>
        </div>

        <div>
          <label
            className="block text-sm font-medium text-gray-700 mb-1"
            htmlFor="id"
          >
            Email
          </label>
          <input
            required
            name="email"
            onChange={handlechange}
            value={form.email}
            id="email"
            type="email"
            placeholder="email"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-800
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                       transition duration-200"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            required
            minLength={8}
            name="password"
            onChange={handlechange}
            value={form.password}
            id="password"
            type="password"
            placeholder="*********"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-800
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                       transition duration-200"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-3 text-white font-semibold
                     hover:bg-blue-700 active:bg-blue-800
                     focus:outline-none focus:ring-2 focus:ring-blue-300
                     transition duration-200"
        >
          تسجيل الدخول
        </button>
        {err && <span className="text-red-500 block text-center">{err}</span>}
        <p className="text-center text-sm text-gray-500">
          ماشي معك حساب الق حساب جديد
          <span
            onClick={() => navigate("/register")}
            className="ml-1 text-blue-600 hover:underline cursor-pointer"
          >
            حساب جديد
          </span>
        </p>
      </form>
    </div>
  );
}
