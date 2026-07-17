# Customer Churn Prediction System

Predict customer churn using Machine Learning and help businesses identify customers who are likely to discontinue their services before they leave.

---

## Overview

Customer retention is one of the most important challenges in the telecom industry. Losing existing customers directly impacts revenue, making churn prediction an essential business problem.

This project develops an end-to-end Machine Learning pipeline that predicts customer churn using customer demographics, subscription details, billing information, and service usage. The trained model is deployed as an interactive Flask web application with a modern user interface.

---

## Problem Statement

Telecom companies collect thousands of customer records every day. Identifying customers who are at risk of leaving enables businesses to provide personalized offers and improve customer satisfaction.

The objective of this project is to classify whether a customer will churn based on historical customer information.

---

## Machine Learning Pipeline

```text
Dataset
      │
      ▼
Data Cleaning
      │
      ▼
Exploratory Data Analysis
      │
      ▼
Feature Engineering
      │
      ▼
Categorical Encoding
      │
      ▼
Train-Test Split
      │
      ▼
Model Training
      │
      ▼
Hyperparameter Tuning
      │
      ▼
Model Evaluation
      │
      ▼
Best Model Selection
      │
      ▼
Model Deployment using Flask
```

---

## Model Development

Instead of selecting the first working model, multiple supervised classification algorithms were trained and evaluated to identify the most suitable solution for this problem.

The experimentation phase included Logistic Regression, Decision Tree, Random Forest, Gradient Boosting, and AdaBoost Classifier. Each model was evaluated using Accuracy, Precision, Recall, F1-Score, and ROC-AUC.

After extensive experimentation and hyperparameter tuning, AdaBoost produced the best balance between predictive performance and generalization, making it the final deployment model.

---

## Why AdaBoost?

AdaBoost was selected because it achieved consistent performance on unseen data while maintaining good precision and recall. Compared with the other models evaluated, it demonstrated better generalization and lower overfitting for this dataset.

---

## Project Architecture

```text
Frontend (HTML + CSS + JavaScript)
            │
            ▼
        Flask Backend
            │
            ▼
   Preprocessing Pipeline
            │
            ▼
    Trained AdaBoost Model
            │
            ▼
    Customer Churn Prediction
```

---

## Technologies Used

Python, Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn, Flask, HTML, CSS, JavaScript

---

## Project Structure

```text
customer-churn-prediction-system/

├── dataset/
├── notebooks/
├── model/
├── static/
├── templates/
├── app.py
├── requirements.txt
├── model.pkl
└── README.md
```

---

## Results

The final application allows users to enter customer information through a simplified interface and instantly predicts whether the customer is likely to churn. The complete pipeline—from preprocessing to prediction—is executed automatically within the Flask application.

---

## Future Scope

Future improvements include integrating explainable AI using SHAP, experimenting with XGBoost, LightGBM, and CatBoost, containerizing the application with Docker, and deploying it on cloud platforms such as AWS or Azure.

---

## Author

**Your Name**

Computer Engineering Student

Machine Learning • Data Analytics • Python • Flask
