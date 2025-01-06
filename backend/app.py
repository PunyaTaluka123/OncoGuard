from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
import numpy as np
import io
import tensorflow as tf

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend-backend communication

# Load the trained ML model
MODEL_PATH = "keras_model.h5"  # Ensure the model file is in the backend folder
model = tf.keras.models.load_model(
    MODEL_PATH, compile=False)  # Load without compilation

# Recompile the model (ensure correct loss & metrics)
model.compile(optimizer="adam", loss="binary_crossentropy",
              metrics=["accuracy"])


@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400

    file = request.files["file"]
    try:
        # Convert image to numpy array
        image = Image.open(io.BytesIO(file.read())).convert("RGB")
        image = image.resize((224, 224))  # Resize to model input size
        image_array = np.array(image) / 255.0  # Normalize pixel values (0-1)
        image_array = np.expand_dims(
            image_array, axis=0)  # Add batch dimension

        # Make prediction
        prediction = model.predict(image_array)

        # Check if output is a single probability (binary classification)
        if prediction.shape[-1] == 1:
            # Extract probability for cancerous
            confidence = float(prediction[0][0])
            label = "Cancerous" if confidence > 0.5 else "Non-Cancerous"
            confidence = confidence if label == "Cancerous" else (
                1 - confidence)  # Adjust confidence
        else:
            # Multi-class case (softmax output)
            # Extract max probability
            confidence = float(np.max(prediction[0]))
            # Get predicted class index
            label_index = int(np.argmax(prediction[0]))
            label = "Cancerous" if label_index == 1 else "Non-Cancerous"

        return jsonify({"label": label, "confidence": round(confidence, 2)})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)
