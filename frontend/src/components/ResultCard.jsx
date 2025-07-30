// // src/components/ResultCard.jsx
// import React from "react";

// function ResultCard({ data }) {
//   return (
//     <div style={{ marginTop: "2rem" }}>
//       <h3>Prediction Result:</h3>
//       <pre>{JSON.stringify(data, null, 2)}</pre>
//     </div>
//   );
// }

// export default ResultCard;
 
// src/components/ResultCard.jsx
import React from "react";

const ResultCard = ({ label, confidence, description }) => {
  return (
    <div className="p-4 bg-white rounded-2xl shadow-md w-full text-center">
      <h3 className="text-xl font-bold text-blue-700 mb-2">Prediction Result</h3>
      <p className="text-lg font-semibold">Class: <span className="text-gray-800">{label}</span></p>
      <p className="text-md text-gray-600">Confidence: {(confidence * 100).toFixed(2)}%</p>
      {description && <p className="text-sm mt-2 text-gray-500">{description}</p>}
    </div>
  );
};

export default ResultCard;
