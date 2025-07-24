# File: app/routes/predict.py
import os
import json
from datetime import datetime
from collections import Counter

from fastapi import APIRouter, File, UploadFile, HTTPException
import torch
import numpy as np
import pandas as pd
from io import BytesIO
from typing import List

from app.services.model_loader import load_model
from app.services.preprocessing import preprocess_ecg_signal

router = APIRouter()

# Load model and device
model, device = load_model()

# Human-readable class labels
CLASS_NAMES = ["Normal", "LBBB", "RBBB", "APC", "PVC"]

def load_ecg_from_file(file: UploadFile) -> np.ndarray:
    """
    Load ECG signal from CSV, NPY, TXT.
    Cleans up non-numeric values and ensures float32 NumPy array.
    """
    contents = file.file.read()
    extension = file.filename.split('.')[-1].lower()

    try:
        if extension == 'csv':
            df = pd.read_csv(BytesIO(contents), header=None, dtype=str)
            flat = df.values.flatten()

            # Convert to numeric, drop invalid, and return as numpy array
            numeric = pd.to_numeric(flat, errors='coerce')
            clean_array = numeric[~np.isnan(numeric)].astype(np.float32)
            return clean_array

        elif extension == 'npy':
            arr = np.load(BytesIO(contents))
            return arr.flatten().astype(np.float32)

        elif extension == 'txt':
            arr = np.loadtxt(BytesIO(contents))
            return arr.flatten().astype(np.float32)

        else:
            raise ValueError("Unsupported file type. Use .csv, .npy, or .txt")

    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to read ECG file: {str(e)}")



@router.post("/predict")
async def predict_ecg(file: UploadFile = File(...)):
    """
    Accept an uploaded ECG file and return predicted heartbeat classes.
    """
    try:
        raw_signal = load_ecg_from_file(file)
    except HTTPException as e:
        raise e

    # Process the raw signal
    try:
        beats_tensor = preprocess_ecg_signal(raw_signal)  # shape: [N, 1, 360]
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Preprocessing failed: {str(e)}")

    # if beats_tensor.shape[0] == 0:
    #     raise HTTPException(status_code=400, detail="No valid heartbeats found in the signal.")

    with torch.no_grad():
        inputs = torch.tensor(beats_tensor).to(device)
        outputs = model(inputs)
        predictions = torch.argmax(outputs, dim=1).cpu().numpy().tolist()

     # Map to human-readable class labels
    class_map = {
        0: "Normal",
        1: "LBBB",
        2: "RBBB",
        3: "Atrial Escape",
        4: "PVC"
    }

    predicted_labels = [class_map[pred] for pred in predictions]
    class_counts = dict(Counter(predicted_labels))

    # 📝 Save logs to disk
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    log_dir = "app/logs"
    os.makedirs(log_dir, exist_ok=True)

    log_data = {
        "filename": file.filename,
        "timestamp": timestamp,
        "num_heartbeats": len(predicted_labels),
        "class_counts": class_counts,
        "predicted_classes": predicted_labels[:10]  # Save preview only
    }

    # Save full prediction and raw data
    with open(os.path.join(log_dir, f"{timestamp}_prediction.json"), "w") as f:
        json.dump(log_data, f, indent=4)

    with open(os.path.join(log_dir, f"{timestamp}_{file.filename}"), "wb") as f:
        f.write(file.file.read())

    return {
        "num_heartbeats": len(predicted_labels),
        "class_counts": class_counts,
        "predicted_classes": predicted_labels
    }
