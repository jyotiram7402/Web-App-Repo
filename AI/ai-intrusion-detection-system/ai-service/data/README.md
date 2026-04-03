# NSL-KDD Dataset

This directory should contain the NSL-KDD dataset files.

## Download Instructions

1. Visit the official dataset page:
   **https://www.unb.ca/cic/datasets/nsl.html**

2. Download the following files:
   - `KDDTrain+.txt` — Full training set (125,973 records)
   - `KDDTest+.txt`  — Full test set (22,544 records)
   - `KDDTrain+_20Percent.txt` — 20% training sample (for quick experiments)

3. Place the files in this directory (`ai-service/data/`):
   ```
   ai-service/
   └── data/
       ├── KDDTrain+.txt
       ├── KDDTest+.txt
       └── README.md  ← you are here
   ```

## Dataset Format

The NSL-KDD dataset is a CSV file with **43 columns**:
- 41 network traffic features
- 1 attack label (e.g., `normal`, `neptune`, `portsweep`, ...)
- 1 difficulty score (1–21)

**No header row** — column names are defined in `model/preprocess.py`.

## Attack Categories

| Category | Attack Types |
|----------|-------------|
| Normal   | normal |
| DoS      | back, land, neptune, pod, smurf, teardrop, mailbomb, apache2, processtable, udpstorm |
| Probe    | ipsweep, nmap, portsweep, satan, mscan, saint |
| R2L      | ftp_write, guess_passwd, imap, multihop, phf, spy, warezclient, warezmaster, ... |
| U2R      | buffer_overflow, loadmodule, perl, rootkit, ps, sqlattack, xterm |

## Training the Model

After placing the dataset files, run from `ai-service/`:

```bash
# Train on full dataset
python model/train.py --data ./data/KDDTrain+.txt

# Train on 20% subset (faster, for development)
python model/train.py --data ./data/KDDTrain+_20Percent.txt

# Custom options
python model/train.py \
  --data ./data/KDDTrain+.txt \
  --test-size 0.2 \
  --random-state 42 \
  --max-iter 1000
```

Or trigger via API:
```bash
curl -X POST http://localhost:8000/train \
  -H "Content-Type: application/json" \
  -d '{"data_path": "./data/KDDTrain+.txt"}'
```

## Expected Model Performance

On the full NSL-KDD dataset with Logistic Regression:

| Metric    | Expected Value |
|-----------|----------------|
| Accuracy  | ~92–95%        |
| Precision | ~91–94%        |
| Recall    | ~92–95%        |
| F1-Score  | ~91–94%        |

Note: Results vary by random seed and preprocessing configuration.

## Alternative: Without Dataset

The AI service works without the dataset using a built-in **heuristic fallback**:
- Rule-based detection using domain knowledge
- Detects DoS (high connection count + error rate)
- Detects Probe (many different services, low bytes)
- Detects R2L (failed logins)
- Detects U2R (root shell acquisition)

Train the model for ML-based detection with higher accuracy.
