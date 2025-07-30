// import { useState } from 'react'
// import axios from 'axios'

// export default function FileUpload({ onResult }) {
//   const [file, setFile] = useState(null)
//   const [status, setStatus] = useState('')

//   const handleUpload = async e => {
//     e.preventDefault()
//     if (!file) return setStatus('Please select a file first.')

//     const formData = new FormData()
//     formData.append('file', file)

//     try {
//       setStatus('Uploading...')
//       const res = await axios.post('/api/classify-ecg-image', formData, {
//         headers: { 'Content-Type': 'multipart/form-data' }
//       })
//       onResult(res.data)
//       setStatus('✅ Prediction received!')
//     } catch (e) {
//       console.error(e)
//       setStatus('❌ Error: ' + (e.response?.data?.detail || e.message))
//     }
//   }

//   return (
//     <form onSubmit={handleUpload}>
//       <input type="file" accept=".csv,.png,.jpg,.jpeg" onChange={e => setFile(e.target.files[0])} />
//       {/* <input
//           type="file"
//           // className="hidden"
//           onChange={e => setFile(e.target.files[0])}
//         /> */}
//       <button type="submit">Upload & Predict</button>
//       <p>{status}</p>
//     </form>
//   )
// }

// src/components/FileUpload.jsx
import React, { useState } from "react";

const FileUpload = ({ onUpload }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setError(null);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select an ECG image file.");
      return;
    }

    try {
      setUploading(true);
      await onUpload(selectedFile);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to upload and classify image.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-4 border rounded-xl shadow bg-white space-y-4 max-w-xl mx-auto">
      <h2 className="text-lg font-semibold">Upload ECG Image</h2>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="block w-full border rounded p-2"
      />
      {error && <p className="text-red-600">{error}</p>}
      <button
        onClick={handleUpload}
        disabled={uploading}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {uploading ? "Uploading..." : "Upload & Analyze"}
      </button>
    </div>
  );
};

export default FileUpload;
