import React from "react";
export default function FileUploader({ onUpload, uploadedFileName, isUploading }) {
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
      e.target.value = ''; 
    }
  };

  return (
    <div className="p-6 border-b border-gray-200 bg-gray-50">
      <div className="flex flex-col sm:flex-row items-center gap-4 max-w-2xl mx-auto">
        <input
          type="file"
          accept=".pdf,.txt,.md,.markdown"
          onChange={handleFileChange}
          disabled={isUploading}
          className="file-input file-input-bordered file-input-primary w-full"
        />
      </div>
      {uploadedFileName && (
        <p className="mt-4 text-center text-green-600 font-semibold">
          📄 Active document: <span className="underline">{uploadedFileName}</span>
        </p>
      )}
    </div>
  );
}