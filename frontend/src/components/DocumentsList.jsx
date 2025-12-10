import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { toast } from "react-hot-toast";

const DocumentsList = ({ refresh }) => {
  const [docs, setDocs] = useState([]);
  useEffect(() => {
    fetchDocuments();
  }, [refresh]);
  const fetchDocuments = async () => {
    try {
      const response = await fetch("http://localhost:5000/documents/");
      const data = await response.json();
      //   console.log(data);
      setDocs(data);
    } catch (error) {
      console.log("Error fetching documents");
    }
  };

  const deletedoc = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/documents/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      toast.success("File Deleted Successfully!!");
      fetchDocuments();
    } catch (error) {
      toast.error("Error deleting document!!");
    }
  };

  //   const viewPDF = async (id) => {
  //     try {
  //       const response = await fetch(`http://localhost:5000/documents/${id}`, {});
  //       //   const data = await response.json();
  //       //   fetchDocuments();
  //     } catch (error) {
  //       console.log("Error viewing document!!");
  //     }
  //   };

  return (
    <>
      <div>DocumentsList</div>
      {docs.length === 0 ? (
        <p className="text-gray-500 text-sm">No documents uploaded yet.</p>
      ) : (
        <ul>
          {docs.map((doc) => {
            return (
              <li
                key={doc.id}
                className="p-3 bg-gray-200 rounded flex justify-between items-center"
              >
                <div>
                  <p className="font-medium">{doc.filename}</p>
                  <p className="text-xs text-gray-600">
                    {(doc.filesize / 1024).toFixed(1)} KB
                  </p>
                  <a
                    href={`http://localhost:5000/documents/${doc.id}`}
                    // href={`http://localhost:5000/documents/jdbvk/${doc.id}`}
                    // href={`http://localhost:5000/documents/${doc.filename}`}
                    target="_blank"
                  >
                    <button
                      //   onClick={() => {
                      //     viewPDF(doc.id);
                      //   }}
                      className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Download
                    </button>
                  </a>
                  <button
                    onClick={() => {
                      deletedoc(doc.id);
                    }}
                    className="ml-4 bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
};

export default DocumentsList;
