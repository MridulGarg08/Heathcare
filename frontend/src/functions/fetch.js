import { useEffect } from "react";
import { useState } from "react";

const UseFetch = () => {
    const [docs, setDocs] = useState([]);
    const fetchDocuments = async () => {
        try {
            const response = await fetch("http://localhost:5000/documents/");
            const data = await response.json();
            console.log(data)
            setDocs(data);
        } catch (error) {
            console.log("Error fetching documents");
        }
    };
    useEffect(() => {
        fetchDocuments();
    }, []);
    console.log(docs)
    // return docs
}

export default UseFetch