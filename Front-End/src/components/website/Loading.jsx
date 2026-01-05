import React from "react";

export default function Loading({ message = "Loading..." }) {
  return (
    <div className="fixed inset-0 bg-gray bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center justify-center">
        <div className="w-14 h-14 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>

        <p className="text-gray-800 text-lg font-semibold">{message}</p>
      </div>
    </div>
  );
}
