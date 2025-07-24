// src/components/BarChart.jsx
import React from 'react';
import { Bar } from 'react-chartjs-2';

export default function BarChart({ counts }) {
  const labels = Object.keys(counts);
  const values = labels.map(l => counts[l]);

  const data = {
    labels,
    datasets: [{
      label: 'Class Distribution',
      data: values,
      backgroundColor: ['#4caf50', '#ff9800', '#2196f3', '#9c27b0', '#f44336'],
    }]
  };

  return (
    <div style={{ width: 400, height: 300 }}>
      <Bar data={data} options={{ responsive: true, plugins: { legend: { display: false } } }} />
    </div>
  );
}
