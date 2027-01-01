# Credit Risk Prediction System

An AI-powered Credit Risk Prediction System that uses Machine Learning to estimate the probability of loan default based on applicant information.

## Project Overview

The Credit Risk Prediction System analyzes financial and personal information of loan applicants and predicts whether an applicant has a higher or lower risk of defaulting on a loan.

The project uses an optimized XGBoost classification model with probability calibration and a validation-based classification threshold.

## Features

- AI-based loan default risk prediction.
- XGBoost machine learning algorithm.
- Hyperparameter tuning using RandomizedSearchCV.
- Probability calibration using Sigmoid Calibration.
- Optimized classification threshold.
- Interactive web interface.
- Real-time prediction results.
- Prediction history using browser LocalStorage.
- Dashboard displaying prediction statistics.

## Technologies Used

**Programming Language**
- Python

**Machine Learning**
- Scikit-learn
- XGBoost
- Pandas
- NumPy
- Joblib

**Backend**
- FastAPI
- Uvicorn

**Frontend**
- HTML
- CSS
- JavaScript

**Development Tools**
- Google Colab
- Visual Studio Code
- Jupyter Notebook
- Git & GitHub

## Machine Learning Workflow

1. Data Loading
2. Data Cleaning and Preprocessing
3. Handling Missing Values
4. Encoding Categorical Features
5. Train, Validation and Test Split
6. XGBoost Model Training
7. Hyperparameter Optimization using RandomizedSearchCV
8. Probability Calibration
9. Classification Threshold Optimization
10. Model Evaluation
11. Model Deployment using FastAPI

## Model Performance

Final evaluation on the held-out test dataset:

| Metric | Score |
|---|---:|
| Accuracy | 93.39% |
| Precision | 92.30% |
| Recall | 75.70% |
| F1 Score | 83.18% |
| ROC AUC | 95.19% |
| Average Precision | 90.80% |

**Optimized Classification Threshold:** 0.507185

### Confusion Matrix

| | Predicted No Default | Predicted Default |
|---|---:|---:|
| Actual No Default | 4857 | 86 |
| Actual Default | 331 | 1031 |

## Project Structure

```text
credit_risk/
│
├── main.py
├── credit_risk_model.pkl
├── best_threshold.pkl
│
├── static/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── cradit_risk.ipynb
├── requirements.txt
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Project Folder

```bash
cd credit_risk
```

### 3. Create Virtual Environment

```bash
python -m venv .venv
```

### 4. Activate Virtual Environment

Windows:

```bash
.venv\Scripts\activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Run FastAPI Server

```bash
python -m uvicorn main:app --reload
```

### 7. Open Application

Visit:

```text
http://127.0.0.1:8000
```

## Prediction Output

The application provides:

- Risk Classification: Low Risk / High Risk
- Default Probability
- Classification Threshold
- Prediction History

## Future Improvements

- Improve recall to identify more potential loan defaults.
- Add model explainability using SHAP.
- Develop a more advanced dashboard.
- Deploy the application on a cloud platform.
- Add secure user authentication and database integration.

## Disclaimer

This project is developed for educational and academic purposes. Predictions are based on historical dataset patterns and should not be considered actual financial advice or used as the sole basis for real loan approval decisions.

## Author

**Abhay Tiwari**

B.Tech – Artificial Intelligence and Machine Learning

**GitHub:** [DevAbhay15](https://github.com/DevAbhay15)

**Project:** Credit Risk Prediction System
