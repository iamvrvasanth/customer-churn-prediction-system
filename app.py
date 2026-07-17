from flask import Flask, render_template, request
import pandas as pd
import joblib
import os

app = Flask(__name__)

# -----------------------------
# Load Model
# -----------------------------

MODEL_PATH = os.path.join("models", "adaboost_churn.pkl")
PREPROCESSOR_PATH = os.path.join("models", "preprocessor.pkl")

model = joblib.load(MODEL_PATH)
preprocessor = joblib.load(PREPROCESSOR_PATH)


# -----------------------------
# Home Page
# -----------------------------

@app.route("/")
def home():
    return render_template("index.html")


# -----------------------------
# Prediction
# -----------------------------

@app.route("/predict", methods=["POST"])
def predict():

    try:

        data = {

    # Visible Inputs
    "Contract": request.form["Contract"],
    "Tenure Months": float(request.form["Tenure Months"]),
    "Monthly Charges": float(request.form["Monthly Charges"]),
    "Total Charges": float(request.form["Total Charges"]),
    "Internet Service": request.form["Internet Service"],
    "Online Security": request.form["Online Security"],
    "Tech Support": request.form["Tech Support"],
    "Payment Method": request.form["Payment Method"],

    # Hidden Defaults
    "Gender": "Male",
    "Senior Citizen": "No",
    "Partner": "No",
    "Dependents": "No",
    "Phone Service": "Yes",
    "Multiple Lines": "No",
    "Online Backup": "No",
    "Device Protection": "No",
    "Streaming TV": "No",
    "Streaming Movies": "No",
    "Paperless Billing": "Yes"

}

        df = pd.DataFrame([data])

        processed = preprocessor.transform(df)

        prediction = model.predict(processed)[0]

        probability = model.predict_proba(processed)[0][1]

        probability = round(probability * 100, 2)

        # -------------------------
        # Prediction Label
        # -------------------------

        if prediction == 1:

            prediction_text = "Customer Will Churn"

            status = "Retention Required"

        else:

            prediction_text = "Customer Will Stay"

            status = "Customer Retained"

        # -------------------------
        # Risk
        # -------------------------

        if probability >= 75:

            risk = "High Risk"

        elif probability >= 45:

            risk = "Medium Risk"

        else:

            risk = "Low Risk"

        # -------------------------
        # Recommendation
        # -------------------------

        if risk == "High Risk":

            recommendation = [

                "Immediately contact the customer",

                "Provide personalized discount",

                "Assign dedicated support",

                "Offer long-term contract",

                "Give loyalty benefits"

            ]

        elif risk == "Medium Risk":

            recommendation = [

                "Send promotional offers",

                "Recommend suitable plans",

                "Follow-up email campaign",

                "Improve customer engagement"

            ]

        else:

            recommendation = [

                "Maintain service quality",

                "Upsell premium plans",

                "Reward loyal customers",

                "Request customer feedback"

            ]

        return render_template(

            "result.html",

            prediction=prediction_text,

            status=status,

            probability=probability,

            risk=risk,

            recommendation=recommendation

        )

    except Exception as e:

        return f"Prediction Error : {e}"


# -----------------------------
# Run
# -----------------------------

if __name__ == "__main__":
    app.run(debug=True)