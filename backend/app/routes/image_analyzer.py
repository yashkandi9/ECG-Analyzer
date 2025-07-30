# app/routes/image_analyzer.py

from fastapi import APIRouter, UploadFile, File
from app.services.image_processor import analyze_ecg_image

router = APIRouter()

@router.post("/analyze-ecg-image")
async def analyze_image(file: UploadFile = File(...)):
    image_bytes = await file.read()
    report = analyze_ecg_image(image_bytes)
    return {"gpt_report": report}
