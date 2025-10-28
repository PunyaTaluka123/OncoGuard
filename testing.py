import torch
import numpy as np
import matplotlib.pyplot as plt
from PIL import Image
from torchvision import transforms
from timm import create_model
from pytorch_grad_cam import GradCAM
from pytorch_grad_cam.utils.image import show_cam_on_image
from pytorch_grad_cam.utils.model_targets import ClassifierOutputTarget

# ===== CONFIG =====
MODEL_PATH = "checkpoints\\model_epoch_50.pt"
IMAGE_PATH = "split_dataset\\val\cancer\\18b79305-949e-4ed8-849c-ec5d5a794752.jpg"  # path to input image
DEVICE = 'cuda' if torch.cuda.is_available() else 'cpu'
TARGET_CLASS = 1  # change this as needed (e.g., 0 for healthy, 1 for cancer)

# ===== Load model =====
model = create_model("convnext_base", pretrained=False, num_classes=2)
model.load_state_dict(torch.load(MODEL_PATH, map_location=DEVICE))
model.eval().to(DEVICE)

# ===== Preprocess image =====
transform = transforms.Compose([
    transforms.Resize((256, 256)),
    transforms.ToTensor(),
    transforms.Normalize([0.5]*3, [0.5]*3)
])

img = Image.open(IMAGE_PATH).convert("RGB")
input_tensor = transform(img).unsqueeze(
    0).to(DEVICE)  # shape: [1, 3, 256, 256]

# ===== Grad-CAM setup =====
# For ConvNeXt, best layer is usually the last norm in the final block
target_layers = [model.stages[-1].blocks[-1].norm]
cam = GradCAM(model=model, target_layers=target_layers)

# ===== Compute Grad-CAM =====
targets = [ClassifierOutputTarget(TARGET_CLASS)]
grayscale_cam = cam(input_tensor=input_tensor, targets=targets)[0]

# ===== Overlay heatmap on image =====
rgb_img = np.array(img.resize((256, 256))).astype(np.float32) / 255.0
cam_image = show_cam_on_image(rgb_img, grayscale_cam, use_rgb=True)

# ===== Display result =====
plt.imshow(cam_image)
plt.title("Grad-CAM")
plt.axis("off")
plt.show()
