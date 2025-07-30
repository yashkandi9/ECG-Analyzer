import React, { useState } from "react";
import FileUpload from "../components/FileUpload";
import ECGPlot from "../components/ECGPlot";
import ResultCard from "../components/ResultCard";
import { uploadSignalFile, fetchReportFromGPT } from "../api/api";

const SignalAnalysis = () => {
  const [data, setData] = useState(null);
  const [result, setResult] = useState(null);
  const [report, setReport] = useState("");

  const handleFileUpload = async (file) => {
    const res = await uploadSignalFile(file);
    setData(res.waveform);
    setResult(res.prediction);
  };

  const handleGenerateReport = async () => {
    const res = await fetchReportFromGPT(result.prediction_text);
    setReport(res.report);
  };

  return (
    <div className="p-4 space-y-6">
      <FileUpload label="Upload ECG Signal (.csv)" onUpload={handleFileUpload} />
      {data && <ECGPlot data={data} />}
      {result && (
        <div>
          <ResultCard result={result} />
          <button onClick={handleGenerateReport} className="btn btn-primary mt-4">
            Generate Full Report
          </button>
          {report && <pre className="mt-4 bg-gray-100 p-4">{report}</pre>}
        </div>
      )}
    </div>
  );
};

export default SignalAnalysis;
