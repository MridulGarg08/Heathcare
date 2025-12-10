import React from "react";
import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";

const UploadForm = ({ onUploadSuccess }) => {
  const [refresh, setRefresh] = useState(0);
  const [File, setFile] = useState();

  const resetForm = () => {
    setFile("");
  };
  const handleUpload = async () => {
    if (!File) {
      alert("Please select a file to upload!!!");
      return;
    }
    const formData = new FormData();
    formData.append("file", File);

    try {
      const response = await fetch("http://localhost:5000/documents/upload", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      toast.success("Upload successful!");
      onUploadSuccess();
      console.log("Uploaded:", data);
      resetForm();
    } catch (error) {
      toast.error("Upload failed!");
    }
  };

  return (
    <>
      <div>
        <label className="block font-medium mb-2">Upload PDF</label>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => {
            let file = e.target.files[0];
            if (file) {
              setFile(file);
            }
          }}
          className="border p-2 rounded w-full"
        />
        {File && (
          <p className="mt-2 text-sm text-gray-600">Selected:{File.name}</p>
        )}

        <button
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          onClick={handleUpload}
        >
          Upload
        </button>
      </div>
    </>
  );
};

export default UploadForm;
