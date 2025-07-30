import React, { useState } from "react";
import FileUpload from "../components/FileUpload";
import ResultCard from "../components/ResultCard";
import { uploadImageFile } from "../api/api";

const ImageAnalysis = () => {
  const [result, setResult] = useState(null);

  const handleImageUpload = async (file) => {
    const res = await uploadImageFile(file);
    setResult(res);
  };

  return (
    <div className="p-4 space-y-6">
      <FileUpload onUpload={handleImageUpload} />
      {result && (
        <ResultCard
          label={result.label}
          confidence={result.confidence}
          description={result.description}
        />
      )}
    </div>
  );
};

export default ImageAnalysis;
