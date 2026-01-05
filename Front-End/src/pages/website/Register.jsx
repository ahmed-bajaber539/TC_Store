import { useState } from "react";
import axios from "axios";
import { baseURL, reg } from "../../Api/Api";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";

export default function Register() {
  const [form, setform] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const navigate = useNavigate();
  // cookies
  const cookies = new Cookies(null, { path: "/" });
  const [err, setErr] = useState("");

  function handlechange(e) {
    setform({ ...form, [e.target.name]: e.target.value });
  }

  async function handlesubmit(e) {
    e.preventDefault();
    setErr("");
    if (form.password !== form.password_confirmation) {
      setErr("كلمتا المرور غير متطابقتين");
      return;
    }

    try {
      const res = await axios.post(`${baseURL}/api/${reg}`, form);
      cookies.set("tc", res.data.token, { path: "/", maxAge: 3600 });
      navigate("/dashboard");
    } catch (error) {
      if (error.response) {
        if (error.response.status === 422) {
          const errors = error.response.data.errors;
          setErr(
            errors?.email?.[0] || errors?.password?.[0] || "بيانات غير صحيحة"
          );
        } else {
          setErr("خطأ من السيرفر");
        }
      } else {
        setErr("مشكلة اتصال بالسيرفر");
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
          <h2 className="text-3xl font-extrabold text-gray-800">
            Create Account
          </h2>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            required
            name="name"
            onChange={handlechange}
            value={form.name}
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            required
            name="email"
            onChange={handlechange}
            value={form.email}
            type="email"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5"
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
            type="password"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirm Password
          </label>
          <input
            required
            minLength={8}
            name="password_confirmation"
            onChange={handlechange}
            value={form.password_confirmation}
            type="password"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-3 text-white font-semibold hover:bg-blue-700"
        >
          Create Account
        </button>

        {err && <span className="text-red-500 block text-center">{err}</span>}
        <p className="text-center text-sm text-gray-500">
          معك حساب من قبل لاتضيع وقت ودخل
          <span
            className="ml-1 text-blue-600 hover:underline cursor-pointer "
            onClick={() => navigate("/login")}
          >
            Sign in
          </span>
        </p>
      </form>
    </div>
  );
}
