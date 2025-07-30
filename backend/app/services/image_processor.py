# app/services/image_processor.py

import base64
from openai import OpenAI
from io import BytesIO
from PIL import Image
from dotenv import load_dotenv
import os

load_dotenv()
# Load your OpenAI API key securely (you can use dotenv or other methods in production)
client = OpenAI()

def analyze_ecg_image(file_bytes: bytes) -> str:
    image_base64 = base64.b64encode(file_bytes).decode("utf-8")
    
    prompt = """
You are an expert cardiology assistant. Analyze this ECG image.
Provide a structured report including:
- Estimated heart rate (if visible)
- Rhythm observations
- Notable waveform features (e.g. QRS, ST segment).
At last, classify it as Normal or Abnormal with a short reason.

Avoid giving any medical diagnosis.
"""

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": "You are a helpful assistant for ECG image analysis."
            },
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": prompt},
                    {"type": "image_url", "image_url": {
                        "url": f"data:image/jpeg;base64,{image_base64}"
                    }}
                ]
            }
        ],
        max_tokens=1000
    )

    return response.choices[0].message.content
