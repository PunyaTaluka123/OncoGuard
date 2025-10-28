import os
import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import transforms, datasets
from torch.utils.data import DataLoader
from timm import create_model
from torch.cuda.amp import GradScaler, autocast
import pandas as pd

# CONFIG
SPLIT_DIR = 'split_dataset'
BATCH_SIZE = 16
EPOCHS = 50
NUM_CLASSES = 2
DEVICE = 'cuda' if torch.cuda.is_available() else 'cpu'
CHECKPOINT_DIR = 'checkpoints'
PATIENCE = 7  # for early stopping

os.makedirs(CHECKPOINT_DIR, exist_ok=True)


def get_dataloaders(split_dir):
    train_transforms = transforms.Compose([
        transforms.Resize((256, 256)),
        transforms.RandomHorizontalFlip(),
        transforms.RandomRotation(20),
        transforms.ColorJitter(0.2, 0.2, 0.2),
        transforms.RandomApply([transforms.GaussianBlur(3)], p=0.3),
        transforms.ToTensor(),
        transforms.Normalize([0.5]*3, [0.5]*3)
    ])
    test_transforms = transforms.Compose([
        transforms.Resize((256, 256)),
        transforms.ToTensor(),
        transforms.Normalize([0.5]*3, [0.5]*3)
    ])

    train_set = datasets.ImageFolder(os.path.join(
        split_dir, 'train'), transform=train_transforms)
    val_set = datasets.ImageFolder(os.path.join(
        split_dir, 'val'), transform=test_transforms)
    test_set = datasets.ImageFolder(os.path.join(
        split_dir, 'test'), transform=test_transforms)

    return (
        DataLoader(train_set, batch_size=BATCH_SIZE, shuffle=True),
        DataLoader(val_set, batch_size=BATCH_SIZE, shuffle=False),
        DataLoader(test_set, batch_size=BATCH_SIZE, shuffle=False)
    )


def train():
    train_loader, val_loader, test_loader = get_dataloaders(SPLIT_DIR)

    model = create_model('convnext_base', pretrained=True, num_classes=NUM_CLASSES)
    model.to(DEVICE)
    criterion = nn.CrossEntropyLoss()
    optimizer = optim.AdamW(model.parameters(), lr=1e-4)
    scheduler = optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=EPOCHS)
    scaler = GradScaler()  # updated to avoid warning

    best_val_acc = 0
    best_epoch = 0
    logs = []

    for epoch in range(1, EPOCHS + 1):
        model.train()
        total_loss = 0
        correct = 0
        total = 0

        for images, labels in train_loader:
            images, labels = images.to(DEVICE), labels.to(DEVICE)
            optimizer.zero_grad()

            with autocast():  # updated to avoid warning
                outputs = model(images)
                loss = criterion(outputs, labels)

            scaler.scale(loss).backward()
            scaler.step(optimizer)
            scaler.update()

            total_loss += loss.item()
            _, predicted = torch.max(outputs, 1)
            correct += (predicted == labels).sum().item()
            total += labels.size(0)

        train_acc = correct / total
        scheduler.step()

        # Validation
        model.eval()
        correct = 0
        total = 0
        with torch.no_grad():
            for images, labels in val_loader:
                images, labels = images.to(DEVICE), labels.to(DEVICE)
                outputs = model(images)
                _, predicted = torch.max(outputs, 1)
                correct += (predicted == labels).sum().item()
                total += labels.size(0)
        val_acc = correct / total

        logs.append({'epoch': epoch, 'train_loss': total_loss,
                     'train_acc': train_acc, 'val_acc': val_acc})
        print(
            f"Epoch {epoch}: Train Acc = {train_acc:.4f}, Val Acc = {val_acc:.4f}, Train_loss = {total_loss:.4f}")

        # Save best model
        if val_acc > best_val_acc:
            best_val_acc = val_acc
            best_epoch = epoch
            torch.save(model.state_dict(), f'{CHECKPOINT_DIR}/best_model.pt')

        # Optional checkpointing every 5 epochs
        if epoch % 5 == 0:
            torch.save(model.state_dict(),
                       f'{CHECKPOINT_DIR}/model_epoch_{epoch}.pt')

    pd.DataFrame(logs).to_csv("training_log.csv", index=False)
    print(f"Training complete. Best val acc: {best_val_acc:.4f} at epoch {best_epoch}")

    # Test Accuracy
    model.load_state_dict(torch.load(f'{CHECKPOINT_DIR}/best_model.pt'))
    model.eval()
    correct = 0
    total = 0
    with torch.no_grad():
        for images, labels in test_loader:
            images, labels = images.to(DEVICE), labels.to(DEVICE)
            outputs = model(images)
            _, predicted = torch.max(outputs, 1)
            correct += (predicted == labels).sum().item()
            total += labels.size(0)
    print(f"Test Accuracy: {correct / total:.4f}")


if __name__ == '__main__':
    train()
