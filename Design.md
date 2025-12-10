Design Document – Patient Document Portal

**1. Tech Stack Choices**
   
Q1. Frontend Framework
Ans: I used React (with Vite) for the frontend.
The main reasons were:

React makes it easy to build UI components that update automatically based on state.

It works well for forms, file uploads, and list rendering.

Vite provides a very fast development setup and quick refresh times.

Q2. Backend Framework
Ans: I chose Express.js for the backend.
Reasons:
Lightweight and easy to set up REST APIs.
Works smoothly with middleware like Multer for handling file uploads.
Good fit for small to medium-sized applications.

Q3. Database Choice
Ans: The project uses SQLite.
Why:
It doesn’t require any separate server installation.
Great for assignments, prototypes, or low-traffic apps.
Simple queries and good enough for storing metadata like filenames and timestamps.

Q4. How I Would Scale to 1,000+ Users
Ans: If the system needed to support more users:
I would switch from SQLite → PostgreSQL for better concurrency.
Files would be stored on a cloud service like AWS S3 instead of the local server.
Backend could be deployed with load balancing (e.g., Nginx + multiple server instances).
Add authentication and role-based access.
Implement rate limiting and file size validation.

**2. Architecture Overview**

High-level Flow
React Frontend
     |
     |  (API calls)
     v
Express Backend
     |
     |  (SQL operations)
     v
SQLite Database
     |
     |  (physical file storage)
     v
Uploads Folder

Explanation:
The frontend sends upload, delete, and fetch requests.
The backend processes the request and interacts with the database.
File metadata is stored in SQLite.
Actual PDF files are stored inside the /uploads directory.

**3. API Specification**

a. Upload Document
URL: /documents/upload
Method: POST
Description: Uploads a PDF file and stores metadata.

Request:
multipart/form-data with field name file

Response:
"Hello!!!"

b. List All Documents
URL: /documents
Method: GET
Description: Returns all documents stored in the DB.

Sample Response:
[
  {
    "id": 1,
    "filename": "file-1728383921-report.pdf",
    "filepath": "uploads/file-1728383921-report.pdf",
    "filesize": 20312,
    "created_at": 1735540199345
  }
]

c. Download a Document

URL: /documents/:id
Method: GET
Description: Downloads the file matching the given ID.
Response is a PDF file download.

d. Delete a Document
URL: /documents/:id
Method: DELETE
Description: Deletes a document from both the database and disk.

Sample Response:
{
  "message": "Document deleted successfully",
  "id": 3
}

**4. Data Flow Description**

Q5. What happens when a file is uploaded?
Ans: User selects a PDF in the frontend.
     The file is sent to the backend as multipart/form-data.
     Multer stores the file inside the uploads/ folder.
     The backend inserts metadata (filename, path, size, timestamp) into SQLite.
     A success response is returned.
     The frontend refreshes the list of documents.

What happens when a file is downloaded?

User clicks the download button.
The frontend opens the URL /documents/:id.
Backend finds the corresponding file record in SQLite.
Express uses res.download() to send the physical file.
Browser downloads the PDF.

**5. Assumptions**

Q6. Assumptions made
Ans: Only PDF files are expected (other formats are not handled).
No authentication is required for this assignment.
Upload sizes are assumed to be reasonably small (few MBs).
Multiple concurrent uploads are unlikely based on project scope.
The application runs locally for demonstration purposes.
No versioning or duplicate-file handling is implemented.

