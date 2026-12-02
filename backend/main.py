
from pathlib import Path

import joblib
import pandas as pd

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# 1. Locate and load the trained ML model

MODEL_PATH = (
    Path(__file__).resolve().parent.parent
    / "traffic_volume_prediction_model.pkl"
)

model = joblib.load(MODEL_PATH)

# Load the original dataset for real analytics

DATASET_PATH = (
    Path(__file__).resolve().parent.parent
    / "Metro_Interstate_Traffic_Volume.csv"
)

df = pd.read_csv(DATASET_PATH, keep_default_na=False)

# Remove duplicate records
df = df.drop_duplicates().copy()

# Convert date_time into datetime format
df["date_time"] = pd.to_datetime(df["date_time"])

# Extract time-based features
df["hour"] = df["date_time"].dt.hour
df["day_of_week"] = df["date_time"].dt.dayofweek

# Identify weekdays and weekends
df["is_weekend"] = (df["day_of_week"] >= 5).astype(int)

# Identify holidays
df["is_holiday"] = (df["holiday"] != "None").astype(int)


# 2. Create the FastAPI application

app = FastAPI(
    title="TrafficIQ API",
    description="API for predicting hourly traffic volume",
    version="1.0.0"
)


# 3. Allow our React frontend to communicate with Python

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
        "https://traffic-iq-xi-swart.vercel.app",

    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# 4. Define the expected input data

class TrafficInput(BaseModel):

    temp: float
    rain_1h: float = Field(ge=0)
    snow_1h: float = Field(ge=0)
    clouds_all: int = Field(ge=0, le=100)
    weather_main: str

    hour: int = Field(ge=0, le=23)
    month: int = Field(ge=1, le=12)
    day_of_week: int = Field(ge=0, le=6)

    is_weekend: int = Field(ge=0, le=1)
    is_holiday: int = Field(ge=0, le=1)


# 5. Create a basic home endpoint

@app.get("/")
def home():
    return {
        "message": "Welcome to TrafficIQ API!",
        "status": "Running"
    }


# 6. Create the prediction endpoint

@app.post("/predict")
def predict_traffic(data: TrafficInput):

    input_df = pd.DataFrame([data.model_dump()])

    prediction = model.predict(input_df)[0]

    return {
        "predicted_traffic_volume": round(float(prediction)),
        "unit": "vehicles per hour"
    }

# 7. Create the analytics endpoint

@app.get("/analytics")
def get_analytics():

    # 1. Hourly traffic trends
    hourly = (
        df.groupby("hour")["traffic_volume"]
        .mean()
        .reindex(range(24), fill_value=0)
    )

    hourly_data = [
        {
            "hour": f"{hour:02d}",
            "value": round(float(value))
        }
        for hour, value in hourly.items()
    ]

    # 2. Weekly traffic distribution
    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

    weekly_data = []

    for day_number, day_name in enumerate(days):

        day_data = df[df["day_of_week"] == day_number]

        weekday_avg = 0
        weekend_avg = 0

        if day_number < 5:
            weekday_avg = round(
                float(day_data["traffic_volume"].mean())
            )
        else:
            weekend_avg = round(
                float(day_data["traffic_volume"].mean())
            )

        weekly_data.append({
            "day": day_name,
            "weekday": weekday_avg,
            "weekend": weekend_avg
        })

    # 3. Weather impact
    weather = (
        df.groupby("weather_main")["traffic_volume"]
        .mean()
        .sort_values(ascending=False)
        .head(8)
    )

    weather_data = [
        {
            "condition": condition,
            "volume": round(float(volume))
        }
        for condition, volume in weather.items()
    ]

    # 4. Weather comparisons using actual observations
    weather_means = df.groupby("weather_main")["traffic_volume"].mean()

    pairs = [
        ("Clear", "Rain"),
        ("Clear", "Clouds"),
        ("Clouds", "Mist"),
        ("Rain", "Snow")
    ]

    comparison_data = []

    for condition_a, condition_b in pairs:

        if condition_a in weather_means.index and condition_b in weather_means.index:

            comparison_data.append({
                "label": f"{condition_a} vs {condition_b}",
                "a": round(float(weather_means[condition_a])),
                "b": round(float(weather_means[condition_b])),
                "aLabel": condition_a,
                "bLabel": condition_b
            })

    return {
        "hourly_trend": hourly_data,
        "weekly_distribution": weekly_data,
        "weather_impact": weather_data,
        "comparison": comparison_data
    }