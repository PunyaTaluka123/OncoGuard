from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
import numpy as np
import io

app = Flask(__name__)
CORS(app)  # Allow frontend to communicate with backend

@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400

    file = request.files["file"]
    try:
        # Convert image to numpy array
        image = Image.open(io.BytesIO(file.read())).convert("RGB")
        image = image.resize((224, 224))  # Resize to match model input size
        image_array = np.array(image)

        # Simulated model output
        fake_prediction = {
            "label": "Cancerous" if np.random.rand() > 0.5 else "Non-Cancerous",
            "confidence": round(float(np.random.uniform(0.7, 0.99)), 2)
        }

        return jsonify(fake_prediction)

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)
