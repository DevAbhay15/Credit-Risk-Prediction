# 💳 Credit Risk Prediction

### AI-Powered Loan Default Risk Assessment System

An end-to-end Machine Learning project that predicts the probability of loan default using applicant financial and personal information.

The application uses a trained Machine Learning model with a FastAPI backend and an interactive web interface to classify loan applicants into **Low Risk** and **High Risk** categories.

## 🚀 Live Demo

**Live Website:** https://credit-risk-prediction-2bdj.onrender.com

## ✨ Features

- Predict loan default probability.
- Classify applicants into Low Risk and High Risk.
- Machine Learning model using XGBoost.
- Data preprocessing using Scikit-learn.
- FastAPI-based REST API.
- Interactive and responsive web interface.
- Prediction history stored in browser LocalStorage.
- Configurable classification threshold.
- Deployed using Render.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Programming Language |
| Pandas | Data Processing |
| NumPy | Numerical Computing |
| Scikit-learn | Preprocessing and Model Selection |
| XGBoost | Machine Learning Model |
| FastAPI | Backend API |
| HTML | Web Structure |
| CSS | Web Styling |
| JavaScript | Frontend Functionality |
| Joblib | Model Serialization |
| Render | Deployment |
| Git & GitHub | Version Control |

## 📊 Input Features

The model uses the following 11 features:

1. Person Age
2. Annual Income
3. Home Ownership
4. Employment Length
5. Loan Intent
6. Loan Grade
7. Loan Amount
8. Loan Interest Rate
9. Loan Percent Income
10. Previous Default History
11. Credit History Length

## ⚙️ Project Architecture

```text
User Input
    |
    v
Frontend (HTML, CSS, JavaScript)
    |
    v
FastAPI Backend
    |
    v
Data Preprocessing
    |
    v
Trained XGBoost Model
    |
    v
Default Probability
    |
    v
Classification Threshold
    |
    v
Low Risk / High Risk
    |
    v
Display Prediction Result
```

## 📁 Project Structure

```text
Credit-Risk-Prediction/
│
├── static/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── .gitkeep
│
├── cradit_risk.ipynb
├── main.py
├── requirements.txt
├── credit_risk_model.pkl
├── best_threshold.pkl
└── README.md
```

## 💻 Run Locally

### 1. Clone Repository

```bash
git clone https://github.com/DevAbhay15/Credit-Risk-Prediction.git
```

### 2. Open Project Directory

```bash
cd Credit-Risk-Prediction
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

### 6. Start FastAPI Server

```bash
uvicorn main:app --reload
```

### 7. Open Application

Visit:

```text
http://127.0.0.1:8000
```

API Documentation:

```text
http://127.0.0.1:8000/docs
```

## 🔍 Prediction Output

The application returns:

- Default Probability
- Default Prediction (0 or 1)
- Classification Threshold
- Final Risk Category

Example:

```json
{
  "default_probability": 0.0145,
  "default_prediction": 0,
  "threshold": 0.5071850943876535,
  "Result": "Low Risk"
}
```

*Example output for demonstration.*

## 📌 Future Improvements

- Improve model performance and calibration.
- Add more model evaluation visualizations.
- Implement user authentication.
- Add downloadable prediction reports.
- Improve dashboard analytics.

## ⚠️ Disclaimer

This project is developed for educational and demonstration purposes only. Predictions are not actual financial advice, loan approval decisions, or guarantees of borrower repayment.

## 👨‍💻 Author

**Abhay Tiwari**

B.Tech – Artificial Intelligence and Machine Learning

GitHub: [@DevAbhay15](https://github.com/DevAbhay15)

Project Repository: [Credit-Risk-Prediction](https://github.com/DevAbhay15/Credit-Risk-Prediction)

---

⭐ If you find this project useful, consider giving it a star!
