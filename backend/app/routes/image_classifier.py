from fastapi import APIRouter, File, UploadFile, HTTPException
from fastapi.responses import JSONResponse

from app.services.image_classifier import predict_ecg_image

router = APIRouter()

@router.post("/classify-ecg-image")
async def classify_ecg_image(file: UploadFile = File(...)):
    try:
        image_bytes = await file.read()
        predicted_class = predict_ecg_image(image_bytes)
        return JSONResponse(content={"predicted_class": predicted_class})
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")
