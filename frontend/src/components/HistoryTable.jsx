// src/components/HistoryTable.jsx
import React from "react";

const HistoryTable = ({ history }) => {
  return (
    <div className="p-4 bg-white rounded-2xl shadow-md w-full overflow-x-auto">
      <h2 className="text-lg font-semibold mb-4">Prediction History</h2>
      <table className="min-w-full border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="px-4 py-2">Date</th>
            <th className="px-4 py-2">Type</th>
            <th className="px-4 py-2">Result</th>
          </tr>
        </thead>
        <tbody>
          {history.map((entry, idx) => (
            <tr key={idx} className="border-t">
              <td className="px-4 py-2">{entry.date}</td>
              <td className="px-4 py-2">{entry.type}</td>
              <td className="px-4 py-2">{entry.result}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HistoryTable;