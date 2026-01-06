export default function Err403() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-6xl font-bold text-red-600 mb-4">403</h1>
      <p className="text-2xl text-gray-700 mb-8">Access Denied</p>
      <p className="text-center text-gray-600 max-w-md">
        You do not have permission to access this page. Please contact the
        administrator if you believe this is an error.
      </p>
    </div>
  );
}
