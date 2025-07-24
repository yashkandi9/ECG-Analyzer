import { useState } from 'react'
import axios from 'axios'

export default function UploadForm({ onResult }) {
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState('')

  const handleUpload = async e => {
    e.preventDefault()
    if (!file) return setStatus('Please select a file first.')

    const formData = new FormData()
    formData.append('file', file)

    try {
      setStatus('Uploading...')
      const res = await axios.post('/api/predict', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      onResult(res.data)
      setStatus('✅ Prediction received!')
    } catch (e) {
      console.error(e)
      setStatus('❌ Error: ' + (e.response?.data?.detail || e.message))
    }
  }

  return (
    <form onSubmit={handleUpload}>
      <input type="file" accept=".csv,.npy,.txt" onChange={e => setFile(e.target.files[0])} />
      <button type="submit">Upload & Predict</button>
      <p>{status}</p>
    </form>
  )
}
