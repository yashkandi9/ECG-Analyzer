import numpy as np
from PIL import Image
import tensorflow as tf
import io

from app.services.custom_layers import PositionalEmbedding

CLASS_NAMES = [
    "Myocardial Infarction",
    "Abnormal Heartbeat",
    "History of MI",
    "Normal"
]

# Load the ViT model (with custom layer)
def load_model():
    model_path = "app/models/vit_ecg_model.keras"
    return tf.keras.models.load_model(
        model_path,
        custom_objects={"PositionalEmbedding": PositionalEmbedding}
    )

model = load_model()

# Preprocessing image
def preprocess_image(image_bytes: bytes) -> np.ndarray:
    image = Image.open(io.BytesIO(image_bytes))
    image = image.resize((256, 182))  # Resize to match model input (W, H)
    image = image.convert("RGB")
    image_array = np.array(image) / 255.0  # Normalize
    image_array = np.expand_dims(image_array, axis=0)  # Add batch dim
    return image_array

# # Predict class
# def predict_ecg_image(image_bytes: bytes) -> int:
#     preprocessed = preprocess_image(image_bytes)
#     predictions = model.predict(preprocessed)
#     predicted_class = int(np.argmax(predictions, axis=1)[0])
#     return predicted_class

def predict_ecg_image(image_bytes: bytes) -> str:
    preprocessed_image = preprocess_image(image_bytes)
    predictions = model.predict(preprocessed_image)
    # Get the index of the highest probability
    predicted_class_index = int(np.argmax(predictions, axis=1)[0])
    # Look up the class name using the index
    class_name = CLASS_NAMES[predicted_class_index]
    return class_name