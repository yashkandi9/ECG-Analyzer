import { useState } from 'react'
import UploadForm from './components/UploadForm.jsx'
import PredictionResults from './components/PredictionResults.jsx'

export default function App() {
  const [predictionData, setPredictionData] = useState(null)

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h1>ECG Classifier</h1>
      <UploadForm onResult={data => setPredictionData(data)} />
      {predictionData && <PredictionResults data={predictionData} />}
    </div>
  )
}
