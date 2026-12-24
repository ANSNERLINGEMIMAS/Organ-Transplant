
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from pathlib import Path

app = FastAPI(title="TransplantAI Research Data API")

# Allow the React frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Excel file location
DATA_FILE = Path(__file__).parent / "data" / "Organ_Donation_and_Transplantation_Data.xlsx"


@app.get("/")
def home():
    return {
        "message": "TransplantAI Research Data API is running"
    }


@app.get("/sheets")
def get_sheets():
    try:
        excel = pd.ExcelFile(DATA_FILE)

        return {
            "sheets": excel.sheet_names,
            "total_sheets": len(excel.sheet_names)
        }

    except Exception as e:
        return {"error": str(e)}


@app.get("/sheet/{sheet_name}")
def get_sheet(sheet_name: str):
    try:
        excel = pd.ExcelFile(DATA_FILE)

        if sheet_name not in excel.sheet_names:
            return {"error": "Sheet not found"}

        df = pd.read_excel(DATA_FILE, sheet_name=sheet_name)
        df = df.fillna("")

        return {
            "sheet_name": sheet_name,
            "columns": df.columns.tolist(),
            "total_records": len(df),
            "data": df.to_dict(orient="records")
        }

    except Exception as e:
        return {"error": str(e)}


@app.get("/gender-analysis")
def get_gender_analysis():
    try:
        df = pd.read_excel(
            DATA_FILE,
            sheet_name="OTC Transplants by Demographics"
        )

        # Select only the national aggregate record
        df = df[
            (df["OTC_Name_State"] == "(All Centers)") &
            (df["Donor Type"] == "All Donors") &
            (df["Organ Transplanted"] == "All Transplanted Organ Types")
        ]

        if df.empty:
            return {"error": "National aggregate record not found"}

        row = df.iloc[0]

        male_total = int(float(row["Transplants with Male Recipients"]))
        female_total = int(float(row["Transplants with Female Recipients"]))

        reported_total = male_total + female_total

        male_percentage = round(male_total / reported_total * 100, 2)
        female_percentage = round(female_total / reported_total * 100, 2)

        return {
            "analysis": "National recipient gender distribution",
            "male_transplants": male_total,
            "female_transplants": female_total,
            "reported_total": reported_total,
            "male_percentage": male_percentage,
            "female_percentage": female_percentage,
            "analysis_scope": "National aggregate (All Centers)",
            "note": (
                "Based on the national All Centers aggregate record. "
                "These are descriptive counts, not evidence of "
                "gender discrimination or unequal access."
            )
        }

    except Exception as e:
        return {"error": str(e)}

@app.get("/age-analysis")
def get_age_analysis():
    try:
        df = pd.read_excel(
            DATA_FILE,
            sheet_name="OTC Transplants by Demographics"
        )

        # Select the national aggregate record only
        row = df[
            (df["OTC_Name_State"] == "(All Centers)") &
            (df["Donor Type"] == "All Donors") &
            (df["Organ Transplanted"] == "All Transplanted Organ Types")
        ]

        if row.empty:
            return {"error": "National aggregate record not found"}

        row = row.iloc[0]

        age_columns = {
            "Pediatric": "Pediatric Transplants",
            "18-30": "Transplants with Recipients Age 18-30",
            "31-40": "Transplants with Recipients Age 31-40",
            "41-50": "Transplants with Recipients Age 41-50",
            "51-60": "Transplants with Recipients Age 51-60",
            "61+": "Transplants with Recipients Age 61+",
            "Not Reported": "Transplants with Recipients Age Not Reported"
        }

        total = int(row["Total Transplants"])
        age_data = []

        for label, column in age_columns.items():
            value = row[column]

            if pd.isna(value) or str(value).strip().lower() in [
                "", "suppressed", "."
            ]:
                count = None
                percentage = None
            else:
                count = int(float(value))
                percentage = round((count / total) * 100, 2)

            age_data.append({
                "age_group": label,
                "transplants": count,
                "percentage": percentage
            })

        return {
            "analysis": "National recipient age distribution",
            "total_transplants": total,
            "data": age_data,
            "note": "Based on the national All Centers aggregate record. Suppressed and unavailable values are treated as missing."
        }

    except Exception as e:
        return {"error": str(e)}
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
import numpy as np


@app.get("/model-evaluation")
def model_evaluation():
    try:
        df = pd.read_excel(
            DATA_FILE,
            sheet_name="Overview - National"
        )

        # Exclude aggregate and partial-year records
        df = df[
            (df["Organ"] != "All") &
            (df["Year"].isin([2021, 2022, 2023, 2024, 2025]))
        ].copy()

        # Define target and input features
        target = "Number of deceased donor organ transplant recipients"

        features = [
            "Year",
            "Organ",
            "Number of candidates added",
            "Number of registrations added"
        ]

        # Convert numerical columns
        numeric_columns = [
            "Year",
            "Number of candidates added",
            "Number of registrations added",
            target
        ]

        for column in numeric_columns:
            df[column] = pd.to_numeric(
                df[column], errors="coerce"
            )

        df = df.dropna(subset=features + [target])

        # Chronological training and testing split
        train = df[df["Year"] <= 2024]
        test = df[df["Year"] == 2025]

        X_train = train[features]
        y_train = train[target]

        X_test = test[features]
        y_test = test[target]

        # Preprocess organ category
        preprocessor = ColumnTransformer(
            transformers=[
                (
                    "organ",
                    OneHotEncoder(handle_unknown="ignore"),
                    ["Organ"]
                )
            ],
            remainder="passthrough"
        )

        # Random Forest regression model
        model = Pipeline([
            ("preprocessor", preprocessor),
            (
                "regressor",
                RandomForestRegressor(
                    n_estimators=200,
                    random_state=42
                )
            )
        ])

        model.fit(X_train, y_train)

        predictions = model.predict(X_test)

        mae = mean_absolute_error(y_test, predictions)
        rmse = np.sqrt(mean_squared_error(y_test, predictions))
        r2 = r2_score(y_test, predictions)

        nonzero = y_test != 0
        mape = np.mean(
            np.abs(
                (y_test[nonzero] - predictions[nonzero])
                / y_test[nonzero]
            )
        ) * 100

        return {
            "model": "Random Forest Regressor",
            "prediction_target": target,
            "training_years": "2021-2024",
            "testing_year": 2025,
            "training_records": len(train),
            "testing_records": len(test),
            "r2_score": round(float(r2), 4),
            "mae": round(float(mae), 2),
            "rmse": round(float(rmse), 2),
            "mape_percentage": round(float(mape), 2),
            "note": (
                "Exploratory evaluation using aggregate annual data. "
                "Results do not measure individual donor-recipient "
                "compatibility. The small dataset limits generalization."
            )
        }

    except Exception as e:
        return {"error": str(e)}
    