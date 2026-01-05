import { useState } from "react";
import axios from "axios";
import Cookies from "universal-cookie";
import { baseURL } from "../../Api/Api";
import { useNavigate } from "react-router-dom";

export default function Adduser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const cookies = new Cookies();
  const token = cookies.get("tc");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (!token) {
      setError("غير مصرح، الرجاء تسجيل الدخول");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await axios.post(
        `${baseURL}/api/user/add`,
        {
          name,
          email,
          role,
          password,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess("تم إضافة المستخدم بنجاح");

      setName("");
      setEmail("");
      setRole("");
      setPassword("");

      setTimeout(() => {
        navigate("/dashboard/users");
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "حدث خطأ أثناء الإضافة");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">إضافة مستخدم جديد</h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md"
      >
        {error && <p className="text-red-500 mb-4">{error}</p>}
        {success && <p className="text-green-500 mb-4">{success}</p>}

        <div className="mb-4">
          <label className="block mb-2">الاسم</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2">الإيميل</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2">الصلاحيات</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            required
          >
            <option value="">اختر الصلاحية</option>
            <option value="1995">admin</option>
            <option value="2001">user</option>
            <option value="3001">seller</option>
          </select>
        </div>

        <div className="mb-6">
          <label className="block mb-2">كلمة المرور</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          {loading ? "جاري الإضافة..." : "إضافة المستخدم"}
        </button>
      </form>
    </div>
  );
}
