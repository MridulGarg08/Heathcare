// import UploadForm from "./components/UploadForm";
// import DocumentsList from "./components/DocumentsList";
import { Toaster, toast } from "react-hot-toast";
import { useState } from "react";

// export default function App() {
//   const refresh = () => {
//     window.location.reload();
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
//         <h1 className="text-2xl font-bold text-center mb-6">
//           Patient Document Portal
//         </h1>

//         <UploadForm onSuccess={refresh} />

//         <hr className="my-6" />

//         <DocumentsList />
//       </div>
//     </div>
//   );
// }
import UploadForm from "./components/UploadForm";
import DocumentsList from "./components/DocumentsList";
export default function App() {
  const [refreshDocs, setRefreshDocs] = useState(0);
  const [showUpload, setShowUpload] = useState(false);
  const [showdocs, setShowDocs] = useState(false);
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Toaster position="top-center" />
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Patient Document Portal
        </h1>

        <div className="mb-10">
          <h2 className="text-xl font-semibold">Upload Section</h2>
          <button
            onClick={() => {
              setShowUpload(!showUpload);
            }}
          >
            Click to Upload
          </button>
          {showUpload && (
            <UploadForm
              onUploadSuccess={() => setRefreshDocs(refreshDocs + 1)}
            />
          )}
          {/* <p className="text-gray-500 text-sm">We will add upload here soon.</p> */}
        </div>

        <hr className="my-6" />

        <div>
          <h2 className="text-xl font-semibold">Documents List</h2>
          <button
            onClick={() => {
              setShowDocs(!showdocs);
            }}
          >
            {showdocs ? "Hide Documents" : "Show Documents"}
          </button>
          {showdocs && <DocumentsList refresh={refreshDocs} />}
          <p className="text-gray-500 text-sm">We will load documents here.</p>
        </div>
      </div>
    </div>
  );
}
