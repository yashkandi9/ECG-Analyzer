import React from "react";

const Home = () => {
  return (
    <div className="p-4 space-y-4">
      <h1 className="text-3xl font-bold">Heart Health & ECG Awareness</h1>
      <p>
        The ECG (Electrocardiogram) is a vital diagnostic tool in identifying heart abnormalities like arrhythmia,
        tachycardia, and more.
      </p>
      <ul className="list-disc pl-6">
        <li>Understanding P, QRS, and T waves</li>
        <li>5 Classifications: Normal, LBBB, RBBB, PVC, PAC</li>
        <li>Facts: 80% of cardiac arrests show ECG anomalies</li>
      </ul>
      <p className="text-gray-500 text-sm mt-8">Explore the tools above to analyze ECG signals or images.</p>
    </div>
  );
};

export default Home;
