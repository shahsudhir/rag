import React from "react";
export default function LoadingDots() {
  return (
    <div className="flex space-x-2">
      <div className="w-3 h-3 bg-gray-500 rounded-full animate-bounce"></div>
      <div className="w-3 h-3 bg-gray-500 rounded-full animate-bounce delay-100"></div>
      <div className="w-3 h-3 bg-gray-500 rounded-full animate-bounce delay-200"></div>
    </div>
  );
}