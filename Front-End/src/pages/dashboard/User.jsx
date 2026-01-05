import axios from "axios";
import { useEffect, useState } from "react";
import { baseURL, users as usersEndpoint } from "../../Api/Api";
import Cookies from "universal-cookie";
import { Link } from "react-router-dom";

import Logout from "../website/Logout";
import Loading from "../../components/website/Loading";
import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal & Toast states
  const [showModal, setShowModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [message, setMessage] = useState(null);

  const cookies = new Cookies();
  const token = cookies.get("tc");

  useEffect(() => {
    if (!token) {
      setError("لا يوجد حساب، سجل الدخول");
      setLoading(false);
      return;
    }

    setLoading(true);
    axios
      .get(`${baseURL}/api/${usersEndpoint}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      });
  }, [token]);

  // فتح المودال عند الضغط على حذف
  const handleDeleteClick = (user) => {
    setUserToDelete(user);
    setShowModal(true);
  };

  // تأكيد الحذف
  const confirmDelete = async () => {
    try {
      await axios.delete(`${baseURL}/api/user/${userToDelete.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers((prev) => prev.filter((u) => u.id !== userToDelete.id));
      setMessage({ type: "success", text: "تم حذف المستخدم بنجاح" });
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "حدث خطأ أثناء الحذف",
      });
    } finally {
      setShowModal(false);
      setUserToDelete(null);
    }
  };

  if (loading) return <Loading message="صبر شوي بجيبهم لك" />;
  if (error) return <p className="text-red-500 font-bold p-4">{error}</p>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">قائمة المستخدمين</h1>
      </div>
      <div className="mb-4">
        <Link
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
          to="/dashboard/users/add"
        >
          إضافة مستخدم جديد
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border-b">#</th>
              <th className="py-2 px-4 border-b">الاسم</th>
              <th className="py-2 px-4 border-b">الإيميل</th>
              <th className="py-2 px-4 border-b">الصلاحيات</th>
              <th className="py-2 px-4 border-b">الاكشن</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr
                key={user.id}
                className="text-center hover:bg-gray-50 transition-colors"
              >
                <td className="py-2 px-4 border-b">{index + 1}</td>
                <td className="py-2 px-4 border-b">{user.name}</td>
                <td className="py-2 px-4 border-b">{user.email}</td>
                <td className="py-2 px-4 border-b">
                  {user.role == "1995"
                    ? "admin"
                    : user.role === "2001"
                    ? "user"
                    : "seler"}
                </td>
                <td className="py-2 px-4 border-b flex justify-center items-center">
                  <Link to={`/dashboard/users/${user.id}`}>
                    <FontAwesomeIcon
                      icon={faPenToSquare}
                      size="lg"
                      className="hover:text-green-500 mr-4 cursor-pointer"
                    />
                  </Link>
                  <FontAwesomeIcon
                    onClick={() => handleDeleteClick(user)}
                    icon={faTrash}
                    size="lg"
                    className="hover:text-red-500 cursor-pointer"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Logout />

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-transparent flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
            <h2 className="text-lg font-bold mb-4">تأكيد الحذف</h2>
            <p className="mb-6">
              هل أنت متأكد أنك تريد حذف المستخدم <b>{userToDelete.name}</b>؟
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                إلغاء
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                حذف
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {message && (
        <div
          className={`fixed bottom-4 right-4 p-4 rounded shadow-lg transition-all ${
            message.type === "success"
              ? "bg-green-500 text-white"
              : "bg-red-500 text-white"
          }`}
        >
          {message.text}
          <button onClick={() => setMessage(null)} className="ml-4 font-bold">
            ✖
          </button>
        </div>
      )}
    </div>
  );
}
