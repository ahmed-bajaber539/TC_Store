import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import { baseURL } from "../../Api/Api";
import Loading from "../../components/website/Loading";

export default function Usex() {
  const { id } = useParams();
  const navigate = useNavigate();
  const cookies = new Cookies();
  const token = cookies.get("tc");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) {
      setError("لا يوجد توكن، سجل الدخول");
      setLoading(false);
      return;
    }

    axios
      .get(`${baseURL}/api/user/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setName(res.data.name || "");
        setEmail(res.data.email || "");
        setRole(res.data.role || "");
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.message || "حدث خطأ أثناء جلب البيانات");
        setLoading(false);
      });
  }, [id, token]);

  async function HandleSubmit(e) {
    e.preventDefault();
    try {
      await axios.post(
        `${baseURL}/api/user/edit/${id}`,
        { name, email, role },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/dashboard/users");
    } catch (err) {
      setError(err.response?.data?.message || "حدث خطأ أثناء التحديث");
      console.log(err);
    }
  }

  if (loading) return <Loading message="صبر شوي لاتستعجل" />;
  if (error) return <p className="p-4 font-bold text-red-500">{error}</p>;

  return (
    <form
      className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md"
      onSubmit={HandleSubmit}
    >
      <h2 className="text-xl font-bold mb-4">تعديل المستخدم</h2>

      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-700 font-bold mb-2">
          الاسم
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="ادخل الاسم"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700 font-bold mb-2">
          الإيميل
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="ادخل الإيميل"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      <div className="mb-4">
        <label htmlFor="role" className="block text-gray-700 font-bold mb-2">
          الصلاحيات
        </label>
        <select
          id="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          <option disabled value="">
            اختر الصلاحية
          </option>
          <option value="1995">admin</option>
          <option value="2001">user</option>
          <option value="2002">seler</option>
        </select>
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
      >
        تحديث المستخدم
      </button>
    </form>
  );
}
