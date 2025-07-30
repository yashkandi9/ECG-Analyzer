// src/components/ECGPlot.jsx
import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const ECGPlot = ({ data }) => {
  return (
    <div className="p-4 bg-white rounded-2xl shadow-md w-full">
      <h2 className="text-lg font-semibold mb-2">ECG Plot</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="time" hide />
          <YAxis domain={["auto", "auto"]} />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#1E40AF" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ECGPlot;
