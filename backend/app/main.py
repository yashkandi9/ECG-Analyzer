# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import predict

app = FastAPI(
    title="ECG Classifier API",
    description="API for classifying ECG signals using HeartNetIEEE",
    version="1.0.0"
)

# Allow frontend (running on localhost:5173 for Vite or Netlify later)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change to ["http://localhost:5173"] for stricter CORS
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(predict.router, prefix="/api")

# @ap
# 
# p.get("/")
# def read_root():
#     return {"message": "ECG Classification API is running 🚀"}
