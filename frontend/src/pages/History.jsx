import React, { useEffect, useState } from "react";
import HistoryTable from "../components/HistoryTable";
import { fetchHistory } from "../api/api";

const History = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory().then(setHistory);
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Prediction History</h2>
      <HistoryTable history={history} />
    </div>
  );
};

export default History;
