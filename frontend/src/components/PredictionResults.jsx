import { useEffect, useState } from 'react'
import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

export default function PredictionResults({ data }) {
  const { class_counts, predicted_classes, num_heartbeats } = data
  const [lastProcessedTime, setLastProcessedTime] = useState('')

  useEffect(() => {
    setLastProcessedTime(new Date().toLocaleTimeString())
  }, [predicted_classes])

  const labels = Object.keys(class_counts)
  const counts = Object.values(class_counts)

  const pieData = {
    labels,
    datasets: [
      {
        data: counts,
        backgroundColor: [
          '#3366CC','#DC3912','#FF9900','#109618','#990099'
        ],
      }
    ]
  }

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Results (Total heartbeats: {num_heartbeats})</h3>
      <p style={{ color: 'green', fontWeight: 'bold' }}>
        Last processed: {lastProcessedTime}
      </p>

      <div style={{ width: '300px' }}>
        <Pie data={pieData} />
      </div>

      <h4>Predicted Labels:</h4>
      <ul style={{ maxHeight: 200, overflowY: 'scroll' }}>
        {predicted_classes.map((label, idx) => (
          <li key={idx} style={{
            backgroundColor: idx === predicted_classes.length - 1 ? '#e0ffe0' : 'transparent',
            padding: '2px 4px',
            borderRadius: '4px'
          }}>
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}
