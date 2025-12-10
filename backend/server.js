import express from 'express'
import multer from 'multer'
import db from "./db.js"
import path from 'path'
import cors from 'cors'
import upload from './multer.js'
import fs from 'fs'


const app = express();
// connectdb();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }))
// app.use(express.static(path.join('uploads')));
app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
    res.send("Hello World!!!");
})

app.post("/documents/upload", upload.single('file'), (req, res) => {
    console.log(req.file);

    const sql = `INSERT INTO documents (filename, filepath, filesize, created_at) VALUES (?, ?, ?, ?)`;

    db.run(sql, [req.file.filename, req.file.path, req.file.size, parseInt(Date.now())], function (err) {
        if (err) {
            console.error('Error inserting data:', err.message);
        } else {
            console.log(`A row has been inserted with rowid ${this.lastID}`);
        }
    })
    return res.json("Hello!!!")
})

app.get("/documents", (req, res) => {
    const sql = `SELECT * FROM documents`;
    db.all(sql, [], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (row) {
            // res.redirect(`http://localhost:5000/${row.filename}`);
            res.json(row)
        }
        else {
            res.status(404).json({ message: 'No Item found' });
        }
    });
})

app.get("/documents/:id", (req, res) => {
    const documentId = req.params.id
    console.log(documentId)
    const sql = `SELECT * FROM documents WHERE id = ?`;

    db.get(sql, [documentId], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (!row) {
            return res.status(404).json({ message: 'Item not found' });

        }
        // return res.json(row)
        // res.redirect(`/uploads/${row.filename}`);
        const filePath = path.join("uploads", row.filename);
        res.download(filePath, row.filename, (err) => {
            if (err) {
                console.error('Error downloading file:', err);
                res.status(500).send('Error downloading file.');
            }
        });

    });
})
app.delete("/documents/:id", (req, res) => {
    const id = req.params.id;

    db.get("SELECT filename FROM documents WHERE id = ?", [id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ message: "Document not found" });

        const filePath = path.join("uploads", row.filename);

        // 1️⃣ Delete DB Entry
        db.run("DELETE FROM documents WHERE id = ?", [id], function (err) {
            if (err) return res.status(500).json({ error: err.message });

            // 2️⃣ Delete the actual file
            fs.unlink(filePath, (fileErr) => {
                if (fileErr) {
                    console.error("Error deleting file:", fileErr);
                    return res.status(500).json({ message: "File delete failed" });
                }

                res.json({
                    message: "Document deleted successfully",
                    id: id,
                });
            });
        });
    });
});


app.listen(5000, () => {
    console.log("Server running on port", 5000);
})
