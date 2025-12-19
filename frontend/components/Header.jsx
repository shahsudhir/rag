import React from "react";
export default function Header() {
  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 text-center">
      <h1 className="text-4xl font-bold mb-3">Document Q&A Assistant</h1>
      <p className="text-lg opacity-90">Upload a document and ask questions about it</p>
    </div>
  );
}