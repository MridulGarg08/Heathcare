🗂️ Patient Document Portal
A simple full-stack application for uploading, storing, listing, downloading, and deleting PDF documents.
Built with React, Node.js (Express), SQLite, and Multer for file handling.

🚀 Features

📤 Upload PDF files
📄 List all uploaded documents
📥 Download documents
❌ Delete documents (file + DB entry)
🔄 Auto-refresh after upload/delete
⚛️ Clean and minimal React UI with Tailwind CSS
💾 Lightweight SQLite database
📁 Files stored securely in a dedicated uploads/ directory

🛠️ Tech Stack
Frontend
React (Vite)
Tailwind CSS
Fetch API
React Hot Toast for notifications

Backend
Node.js + Express
Multer (file upload)
SQLite3 (database)
CORS enable
Express static route for serving files

📁 Project Structure

backend/
│── server.js
│── db.js
│── multer.js
│── uploads/          # Uploaded files stored here
│── database.db
│── ...


frontend/
│── src/
│   ├── components/
│   │   ├── UploadForm.jsx
│   │   └── DocumentsList.jsx
│   └── App.jsx
│── index.html
│── ...
README.md


⚙️ Backend Setup
1️⃣ Install dependencies
cd backend
npm install

2️⃣ Start the server
npm run dev

Backend will run at:
http://localhost:5000

🧩 Important Backend Highlights
File Upload (POST /documents/upload)
Uses Multer to store PDFs inside ./uploads/
Saves file details inside SQLite:
filename
filepath
file size
timestamp\
Document Listing (GET /documents)\
Returns full list of uploaded documents.
File Download (GET /documents/:id)
Looks up file by ID
Uses res.download() to return the file
Delete Document (DELETE /documents/:id)
Removes database entry
Removes actual file from diskSends confirmation response

🎨 Frontend Setup
1️⃣ Install dependencies
cd frontend
npm install

2️⃣ Run development server
npm run dev


Frontend runs at:

http://localhost:5173

🧩 Frontend Components
UploadForm.jsx
Select + upload PDF
Shows selected filename
Resets after upload
Notifies user using toast messages

DocumentsList.jsx
Fetches all documents
Download button opens file directly
Delete button removes file + entry
Auto refresh when file changes

App.jsx
Toggles upload section
Toggles documents list
Manages refresh mechanism

📷 Screenshots

<img width="1857" height="844" alt="image" src="https://github.com/user-attachments/assets/678d610e-8f89-41e3-8094-c7a92d0326a6" />

<img width="1869" height="739" alt="image" src="https://github.com/user-attachments/assets/34e9bd50-9448-424a-bc3c-3c86f6382554" />

