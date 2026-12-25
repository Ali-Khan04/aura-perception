# Retail Robot Vision Pipeline

Computer vision pipeline for the autonomous retail robot: object detection and edge-deployment comparison of YOLOv8n, YOLO11n and YOLO26n on Pakistani grocery products.

**Deployed detection model: YOLO26n.**

The project compares:

- Detection accuracy
- Precision and recall
- Validation performance
- Held-out test performance
- Negative/background rejection
- Model complexity
- Inference latency and FPS
- PyTorch vs NCNN deployment performance
- End-to-end pick success

The final deployment target is a **Raspberry Pi 5 with 8 GB RAM**.

## Directory Structure

- `calibration/` - Shelf slot calibration and YOLO slot detection.
- `datasets/` - Training and testing datasets (excluded from Git).
- `models/` - Base models and exported model formats (excluded from Git).
- `scripts/` - Dataset preparation, training and evaluation scripts.
- `evaluation/` - Training runs, evaluation results and test outputs (excluded from Git).
- `images/` - Example detection outputs used in this README.

---

# Latest Three-Model Comparison

YOLOv8n, YOLO11n and YOLO26n (fine-tuned) were evaluated on the same set of **63 labelled images**. This set is separate from the 153-image and 253-image sets used in the earlier YOLOv8n/YOLO11n experiments below, so the scores are not directly comparable.

## Detection Results

| Metric              | YOLOv8n    | YOLO11n | YOLO26n    |
| ------------------- | ---------: | ------: | ---------: |
| mAP@0.50            | **0.8967** |  0.7444 |     0.8848 |
| mAP@0.50:0.95       | **0.5628** |  0.4364 |     0.5610 |
| Precision           |     0.8598 |  0.8090 | **0.8942** |
| Recall              |     0.8598 |  0.6729 | **0.8692** |
| F1-score            |     0.8598 |  0.7347 | **0.8815** |
| Inference time (ms) |     217.41 |  200.34 | **186.33** |
| Inference FPS       |       4.60 |    4.99 |   **5.37** |
| Peak memory (MB)    |     125.89 |  125.89 |     125.89 |

## Per-Class Average Precision

| Model   | Class  |  AP@0.50 | AP@0.50:0.95 |
| ------- | ------ | -------: | -----------: |
| YOLOv8n | Candi  |   0.8531 |       0.5229 |
| YOLOv8n | Prince |   0.9128 |       0.5186 |
| YOLOv8n | Sooper |   0.9241 |       0.6468 |
| YOLO11n | Candi  |   0.5207 |       0.3071 |
| YOLO11n | Prince |   0.8375 |       0.4410 |
| YOLO11n | Sooper |   0.8749 |       0.5612 |
| YOLO26n | Candi  |   0.7994 |       0.5277 |
| YOLO26n | Prince |   0.9470 |       0.5374 |
| YOLO26n | Sooper |   0.9079 |       0.6180 |

## Image-Level Results

Whether each model correctly decides if a product is present in an image (63 images x 3 classes).

| Model   |   Accuracy | TP | TN | FP | FN | Avg. processing per image |
| ------- | ---------: | -: | -: | -: | -: | ------------------------: |
| YOLOv8n |     92.06% | 96 | 78 |  4 | 11 |                 297.29 ms |
| YOLO11n |     80.42% | 77 | 75 |  7 | 30 |                 311.93 ms |
| YOLO26n | **93.65%** | 99 | 78 |  4 |  8 |                 348.81 ms |

| Model   | Class  | Accuracy | Precision |  Recall |
| ------- | ------ | -------: | --------: | ------: |
| YOLOv8n | Candi  |   93.65% |    96.00% |  88.89% |
| YOLOv8n | Prince |   90.48% |    93.33% |  93.33% |
| YOLOv8n | Sooper |   92.06% |   100.00% |  85.71% |
| YOLO11n | Candi  |   76.19% |    92.86% |  48.15% |
| YOLO11n | Prince |   77.78% |   100.00% |  68.89% |
| YOLO11n | Sooper |   87.30% |    84.62% |  94.29% |
| YOLO26n | Candi  |   95.24% |    96.15% |  92.59% |
| YOLO26n | Prince |   90.48% |    97.56% |  88.89% |
| YOLO26n | Sooper |   95.24% |    94.44% |  97.14% |

## Example Detections

Green boxes are ground truth and red boxes are predictions. These are single examples on different images, not a like-for-like comparison.

| YOLOv8n | YOLO11n | YOLO26n |
| :-----: | :-----: | :-----: |
| <img src="images/yolov8n_example.png" width="260" alt="YOLOv8n example"> | <img src="images/yolo11n_example.png" width="260" alt="YOLO11n example"> | <img src="images/yolo26n_example.png" width="260" alt="YOLO26n example"> |
| One merged box over two packets, Sooper missed | All three detected | All three detected |

## Model Selection

YOLOv8n has a slightly higher mAP, but YOLO26n has the highest image-level accuracy, the best precision, recall and F1-score, the fewest false negatives and the lowest inference time. Its average processing time per image was the highest of the three. False negatives matter most here, because a missed detection means the requested product is not picked.

## Pick-and-Place Results (physical 6-DOF arm)

The arm picks from predefined shelf slots.

| Test                             | Success |
| -------------------------------- | ------: |
| Arm execution (product detected) |   10/10 |
| End-to-end (including detection) |    8/10 |

The misses happened when arm movement disturbed the camera view and the product was not detected. Keeping the camera steady during arm motion is the proposed fix.

---

## Installation

Python 3.12+ is recommended.

### 1. Create a Virtual Environment

The virtual environment is maintained at the repository root.

```bash
python -m venv .venv
```

Activate the environment.

#### Windows - Git Bash

```bash
source .venv/Scripts/activate
```

#### Windows - PowerShell

```powershell
.venv\Scripts\Activate.ps1
```

#### Linux / Raspberry Pi

```bash
source .venv/bin/activate
```

---

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

The project uses a hardware-neutral `requirements.txt` so that the repository can run on CPU-only machines, NVIDIA GPU systems, and Raspberry Pi.

Recommended `requirements.txt`:

```txt
ultralytics==8.4.147
PyYAML>=6.0
matplotlib>=3.8
```

Ultralytics installs its required dependencies, including PyTorch, OpenCV, NumPy, Pillow, and related packages.

---

### Optional NVIDIA GPU Acceleration

The project can run entirely on CPU.

For systems with an NVIDIA GPU, install a CUDA-enabled version of PyTorch compatible with the installed NVIDIA driver and operating system.

After installing the appropriate CUDA-enabled PyTorch build, verify GPU availability:

```bash
python -c "import torch; print('CUDA:', torch.cuda.is_available()); print('GPU:', torch.cuda.get_device_name(0) if torch.cuda.is_available() else 'CPU')"
```

Example output:

```text
CUDA: True
GPU: NVIDIA GeForce RTX 4060
```

Training can then use `device=0`. For CPU-only systems use `device=cpu`.

Example GPU training:

```bash
yolo detect train model=yolo11n.pt data=filtered_dataset/data.yaml epochs=100 imgsz=640 batch=16 device=0
```

Example CPU training:

```bash
yolo detect train model=yolo11n.pt data=filtered_dataset/data.yaml epochs=100 imgsz=640 batch=16 device=cpu
```

CPU training is supported but significantly slower.

---

### Raspberry Pi 5

On Raspberry Pi OS / Ubuntu:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

The Raspberry Pi uses CPU inference.

For final deployment, the trained models are exported to **NCNN**, which provides significantly better ARM CPU performance than native PyTorch inference.

---

## Development Hardware

Training was performed locally using:

| Component           | Configuration                |
| ------------------- | ---------------------------- |
| GPU                 | NVIDIA GeForce RTX 4060 8 GB |
| Training Framework  | Ultralytics                  |
| PyTorch             | 2.14.0                       |
| CUDA Runtime        | CUDA 13.0                    |
| Training Image Size | 640 x 640                    |

Edge deployment benchmarking was performed on:

| Component         | Configuration  |
| ----------------- | -------------- |
| Device            | Raspberry Pi 5 |
| RAM               | 8 GB           |
| Inference Device  | CPU            |
| Optimized Backend | NCNN           |

---

# Dataset

The original dataset was obtained from Roboflow Universe.

## Original Grocery Dataset

The source dataset contains approximately:

- 14,137 annotated images
- 25 grocery-product classes
- YOLO object-detection annotations

For the FYP-2 experiment, the dataset was filtered to three Pakistani grocery products.

| Class ID | Product                    |
| -------: | -------------------------- |
|        0 | LU Candi Biscuit           |
|        1 | LU Prince Biscuit          |
|        2 | Peek Freans Sooper Biscuit |

---

## Initial Filtered Dataset

| Split      | Images |
| ---------- | -----: |
| Training   |  1,139 |
| Validation |    334 |
| Testing    |    153 |
| Total      |  1,626 |

The exact same train, validation, and test splits were used for YOLOv8n and YOLO11n.

---

# Training Configuration (YOLOv8n and YOLO11n)

Both models were trained using identical settings.

| Parameter   | Value                   |
| ----------- | ----------------------- |
| Epochs      | 100                     |
| Image Size  | 640 x 640               |
| Batch Size  | 16                      |
| Random Seed | 42                      |
| GPU         | NVIDIA GeForce RTX 4060 |
| Task        | Object Detection        |
| Framework   | Ultralytics             |

Both experiments started from the official pretrained model weights, so the models were **fine-tuned using transfer learning** rather than trained from scratch.

---

# Accuracy, Validation and Testing

## Training

Training is where the model learns. It updates its internal weights using the **1,139 training images**.

## Validation

Validation evaluates the model while training is taking place. The **334 validation images** are not used to update model weights. They are used to:

- monitor generalization
- evaluate performance after epochs
- compare checkpoints
- select the best model

Ultralytics automatically performs validation during training and saves the best checkpoint as `best.pt`.

## Testing

Testing is the final evaluation performed after training. The original held-out test set contained **153 images**.

---

# Detection Metrics

Object detection does not normally use a single classification-style accuracy value. The main metrics are Precision, Recall, mAP@0.50 and mAP@0.50:0.95. All range from 0.0 to 1.0 and can be read as percentages (0.998 = 99.8%).

## Precision

Precision measures how often a detection made by the model is correct. High precision means few false detections.

## Recall

Recall measures how many actual target objects in the dataset were successfully detected.

## mAP@0.50

mAP@0.50 evaluates object detection using an Intersection over Union threshold of 0.50. It measures both correct classification and correct bounding-box localization.

## mAP@0.50:0.95

A stricter metric that averages performance across IoU thresholds from 0.50 to 0.95 in steps of 0.05. It is treated as the **primary overall detection-performance metric** in this project.

---

# Initial Validation Results

| Metric        | YOLOv8n | YOLO11n |
| ------------- | ------: | ------: |
| Precision     |   0.999 |   0.999 |
| Recall        |   1.000 |   1.000 |
| mAP@0.50      |   0.995 |   0.995 |
| mAP@0.50:0.95 |   0.898 |   0.895 |

Per-class mAP@0.50:0.95:

| Class  | YOLOv8n | YOLO11n |
| ------ | ------: | ------: |
| Candi  |   0.903 |   0.896 |
| Prince |   0.851 |   0.858 |
| Sooper |   0.939 |   0.932 |

---

# Initial Held-Out Test Results (153 images)

| Metric        |   YOLOv8n | YOLO11n |
| ------------- | --------: | ------: |
| Precision     |     0.998 |   0.998 |
| Recall        |     1.000 |   1.000 |
| mAP@0.50      |     0.995 |   0.995 |
| mAP@0.50:0.95 | **0.899** |   0.890 |

Per-class mAP@0.50:0.95:

| Class  |   YOLOv8n | YOLO11n |
| ------ | --------: | ------: |
| Candi  | **0.891** |   0.872 |
| Prince | **0.851** |   0.849 |
| Sooper | **0.955** |   0.948 |

YOLOv8n achieved slightly higher initial test accuracy.

---

# Model Complexity

| Parameter  |   YOLOv8n |       YOLO11n |
| ---------- | --------: | ------------: |
| Parameters | 3,006,233 | **2,582,737** |
| GFLOPs     |       8.1 |       **6.4** |

---

# Initial Raspberry Pi 5 PyTorch Benchmark

Both original `.pt` models were benchmarked on the same 153 images.

| Metric            |       YOLOv8n |   YOLO11n |
| ----------------- | ------------: | --------: |
| Average Inference | **530.88 ms** | 556.41 ms |
| Inference FPS     |      **1.88** |      1.80 |
| End-to-End FPS    |      **1.84** |      1.76 |
| Total Time        |   **83.16 s** |   86.89 s |

---

# Initial Raspberry Pi 5 NCNN Benchmark

| Metric           | YOLOv8n NCNN |  YOLO11n NCNN |
| ---------------- | -----------: | ------------: |
| Preprocess       |      9.73 ms |   **9.39 ms** |
| Inference        |    194.41 ms | **112.75 ms** |
| Postprocess      |      1.94 ms |   **1.64 ms** |
| Pipeline Latency |    206.09 ms | **123.77 ms** |
| Inference FPS    |         5.14 |      **8.87** |
| End-to-End FPS   |         4.81 |      **7.96** |
| Total Time       |      31.82 s |   **19.21 s** |

NCNN produced a major performance improvement over native PyTorch inference.

---

# Negative / Background Sample Experiment

Live-camera testing revealed occasional false-positive detections on non-target objects, such as people, faces, hands, doors, windows, unrelated grocery items and other objects in the environment. These commonly appeared at significantly lower confidence than genuine biscuit detections.

The original filtered dataset had substantial background inside product images, but very few images where **none of the target classes were present**. Explicit negative samples were added, each with an **empty YOLO label file**.

## Negative Grocery Samples

**300 non-target grocery images** from the original 25-class dataset, containing none of Candi, Prince or Sooper: drinks, chips, tea, soap, shampoo, toothpaste and other products.

## Person and Retail Background Samples

**87 person / retail-background images** containing people, faces, hands, doors, windows, retail environments, shelves and non-target packaged products.

The objective was not to detect people, but to treat everything other than the three target products as background.

---

# Negative-Enhanced Training Dataset

| Category                                |    Images |
| --------------------------------------- | --------: |
| Original target-product training images |     1,139 |
| Non-target grocery negatives            |       300 |
| Person/background negatives             |        87 |
| **Total training images**               | **1,526** |

The original validation and test sets were retained. YOLOv8n and YOLO11n were retrained from their original pretrained weights, producing `yolov8n_negatives` and `yolo11n_negatives`. The previous models were preserved as baselines.

---

# Mixed Evaluation Dataset

| Type                              |  Images |
| --------------------------------- | ------: |
| Target-product test images        |     153 |
| Unseen negative/background images |     100 |
| **Total**                         | **253** |

The 100 negative images came from the original Roboflow test split, contained none of the three products and had empty label files. This measures both whether the models detect the target products and whether they ignore non-target objects.

---

# Mixed Evaluation Results

| Metric        | YOLOv8n + Negatives | YOLO11n + Negatives |
| ------------- | ------------------: | ------------------: |
| Precision     |               0.998 |               0.998 |
| Recall        |               1.000 |               1.000 |
| mAP@0.50      |               0.995 |               0.995 |
| mAP@0.50:0.95 |           **0.892** |           **0.892** |

Per-class mAP@0.50:0.95:

| Class  |   YOLOv8n |   YOLO11n |
| ------ | --------: | --------: |
| Candi  | **0.887** |     0.879 |
| Prince |     0.845 | **0.848** |
| Sooper |     0.945 | **0.950** |

Overall performance was effectively tied.

---

# Effect of Negative Samples

Qualitative live-camera testing showed a substantial reduction in false positives on faces, hands, people, unrelated objects and non-target groceries, while retaining strong confidence on the target products.

---

# Raspberry Pi 5 PyTorch Benchmark (negative-trained models, 153 images)

| Metric           | YOLOv8n PyTorch | YOLO11n PyTorch |
| ---------------- | --------------: | --------------: |
| Preprocess       |         9.34 ms |     **9.02 ms** |
| Inference        |   **546.67 ms** |       564.61 ms |
| Postprocess      |         1.24 ms |         1.25 ms |
| Pipeline Latency |   **557.25 ms** |       574.88 ms |
| Inference FPS    |        **1.83** |            1.77 |
| End-to-End FPS   |        **1.79** |            1.73 |
| Total Time       |     **85.52 s** |         88.23 s |

---

# Raspberry Pi 5 NCNN Benchmark (negative-trained models)

| Metric           | YOLOv8n NCNN |  YOLO11n NCNN |
| ---------------- | -----------: | ------------: |
| Preprocess       |  **7.93 ms** |       7.98 ms |
| Inference        |    160.02 ms | **154.66 ms** |
| Postprocess      |      1.41 ms |       1.41 ms |
| Pipeline Latency |    169.36 ms | **164.06 ms** |
| Inference FPS    |         6.25 |      **6.47** |
| End-to-End FPS   |         5.84 |      **6.03** |
| Total Time       |      26.18 s |   **25.36 s** |

NCNN substantially improved Raspberry Pi inference performance over PyTorch for both models.

---

# Live Camera Inference

YOLOv8n NCNN on Raspberry Pi:

```bash
yolo detect predict \
model="new-ncnn-models/yolov8n_negatives_ncnn_model" \
source=0 \
imgsz=640 \
conf=0.25 \
show=True
```

YOLO11n:

```bash
yolo detect predict \
model="new-ncnn-models/yolo11n_negatives_ncnn_model" \
source=0 \
imgsz=640 \
conf=0.25 \
show=True
```

If the USB camera is not index `0`, use `source=1` or the appropriate camera index.

---

# NCNN Export

YOLOv8n:

```bash
yolo export \
model="runs/detect/results/yolov8n_negatives/weights/best.pt" \
format=ncnn \
imgsz=640
```

YOLO11n:

```bash
yolo export \
model="runs/detect/results/yolo11n_negatives/weights/best.pt" \
format=ncnn \
imgsz=640
```

---

# Evaluation Summary

| Evaluation Requirement              | Status    |
| ----------------------------------- | --------- |
| Model training                      | Completed |
| Validation                          | Completed |
| Held-out testing                    | Completed |
| Precision and recall measurement    | Completed |
| mAP@0.50 and mAP@0.50:0.95          | Completed |
| Per-class evaluation                | Completed |
| Background/negative evaluation      | Completed |
| Live-camera inference               | Completed |
| Raspberry Pi 5 deployment           | Completed |
| PyTorch and NCNN benchmarks         | Completed |
| YOLOv8n vs YOLO11n vs YOLO26n       | Completed |
| Physical pick-and-place test        | Completed |

---

# Engineering Conclusion

All three nano models were compared on the three Pakistani grocery products. On the 63-image comparison set, **YOLO26n** reached 93.65% image-level accuracy, 0.8942 precision, 0.8692 recall and 0.8848 mAP@0.50, and is the deployed detection model. YOLOv8n was marginally ahead on mAP, and YOLO11n was clearly weaker on this set.

Earlier experiments showed that adding negative samples improved live-camera rejection of non-target objects, and that NCNN significantly outperformed native PyTorch inference on the Raspberry Pi 5.

With the physical arm, end-to-end picking succeeded in 8 of 10 trials.
