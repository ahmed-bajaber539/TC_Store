import { Link } from "react-router-dom";
export default function Exrr404() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-6xl font-bold text-red-600 mb-4">404</h1>
      <p className="text-2xl text-gray-700 mb-8">Page Not Found</p>
      <p className="text-center text-gray-600 max-w-md">
        The page you are looking for does not exist. It might have been moved or
        deleted. Please check the URL or return to the homepage.
      </p>
      <Link
        to="/"
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Go to Homepage
      </Link>
    </div>
  );
}
