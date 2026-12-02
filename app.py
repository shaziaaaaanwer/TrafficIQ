
import streamlit as st
import pandas as pd
import joblib

# ---------------- PAGE CONFIGURATION ----------------

st.set_page_config(
    page_title="TrafficIQ | Traffic Predictor",
    page_icon="🚦",
    layout="wide"
)

# ---------------- CUSTOM STYLING ----------------

st.markdown("""
<style>
    .stApp {
        background-color: #F4F7FC;
    }

    .block-container {
        padding-top: 2rem;
        padding-bottom: 3rem;
        max-width: 1150px;
    }

    .hero {
        background: linear-gradient(120deg, #101D3A, #234B91);
        padding: 35px;
        border-radius: 18px;
        color: white;
        margin-bottom: 25px;
    }

    .hero h1 {
        color: white;
        font-size: 38px;
        margin-bottom: 8px;
    }

    .hero p {
        color: #D7E4FA;
        font-size: 16px;
    }

    .section-title {
        color: #172B4D;
        font-size: 23px;
        font-weight: 700;
    }

    div[data-testid="stForm"] {
        background: white;
        padding: 25px;
        border-radius: 16px;
        border: 1px solid #E2E8F0;
    }

    div.stButton > button,
    div[data-testid="stFormSubmitButton"] > button {
        background-color: #2457B2;
        color: white;
        border-radius: 9px;
        border: none;
        padding: 12px 20px;
        font-weight: 600;
        width: 100%;
    }

    div.stButton > button:hover,
    div[data-testid="stFormSubmitButton"] > button:hover {
        background-color: #173E85;
        color: white;
    }

    .result-card {
        background: white;
        padding: 28px;
        border-radius: 16px;
        border: 1px solid #DCE6F5;
        text-align: center;
        margin-top: 20px;
    }

    .result-label {
        color: #64748B;
        font-size: 15px;
    }

    .result-value {
        color: #2457B2;
        font-size: 42px;
        font-weight: 800;
    }

    .footer {
        text-align: center;
        color: #8492A6;
        font-size: 13px;
        padding-top: 35px;
    }
</style>
""", unsafe_allow_html=True)


# ---------------- LOAD MODEL ----------------

@st.cache_resource
def load_model():
    return joblib.load("traffic_volume_prediction_model.pkl")

model = load_model()


# ---------------- HEADER ----------------

st.markdown("""
<div class="hero">
    <h1>🚦 TrafficIQ</h1>
    <p>Intelligent Traffic Volume Prediction Using Machine Learning</p>
    <p>Estimate hourly traffic volume using weather and time-based conditions.</p>
</div>
""", unsafe_allow_html=True)


# ---------------- INPUT FORM ----------------

st.markdown(
    '<p class="section-title">Enter Traffic Conditions</p>',
    unsafe_allow_html=True
)

with st.form("traffic_prediction_form"):

    col1, col2 = st.columns(2)

    with col1:
        st.subheader("🌦️ Weather Information")

        temperature = st.number_input(
            "Temperature (°C)",
            min_value=-50.0,
            max_value=60.0,
            value=20.0
        )

        rain = st.number_input(
            "Rainfall in last hour (mm)",
            min_value=0.0,
            value=0.0
        )

        snow = st.number_input(
            "Snowfall in last hour (mm)",
            min_value=0.0,
            value=0.0
        )

        clouds = st.slider(
            "Cloud Coverage (%)",
            0, 100, 50
        )

        weather = st.selectbox(
            "Weather Condition",
            [
                "Clear", "Clouds", "Mist", "Rain", "Snow",
                "Drizzle", "Haze", "Thunderstorm", "Fog",
                "Smoke", "Squall"
            ]
        )

    with col2:
        st.subheader("🕒 Time Information")

        hour = st.slider(
            "Hour of the Day",
            0, 23, 12
        )

        month = st.selectbox(
            "Month",
            list(range(1, 13))
        )

        day_names = [
            "Monday", "Tuesday", "Wednesday",
            "Thursday", "Friday", "Saturday", "Sunday"
        ]

        selected_day = st.selectbox(
            "Day of the Week",
            day_names
        )

        is_holiday = st.checkbox("Is it a holiday?")

    submitted = st.form_submit_button("🚀 Predict Traffic Volume")


# ---------------- PREDICTION ----------------

if submitted:

    day_of_week = day_names.index(selected_day)
    is_weekend = int(day_of_week in [5, 6])

    # Convert Celsius to Kelvin
    temperature_kelvin = temperature + 273.15

    input_data = pd.DataFrame([{
        "temp": temperature_kelvin,
        "rain_1h": rain,
        "snow_1h": snow,
        "clouds_all": clouds,
        "weather_main": weather,
        "hour": hour,
        "month": month,
        "day_of_week": day_of_week,
        "is_weekend": is_weekend,
        "is_holiday": int(is_holiday)
    }])

    prediction = model.predict(input_data)[0]

    st.markdown(f"""
    <div class="result-card">
        <p class="result-label">PREDICTED TRAFFIC VOLUME</p>
        <div class="result-value">{round(prediction):,}</div>
        <p style="color:#64748B;">Estimated vehicles per hour</p>
    </div>
    """, unsafe_allow_html=True)

    st.caption(
        "Note: This is a model-based estimate, not a live traffic reading."
    )


# ---------------- FOOTER ----------------

st.markdown("""
<div class="footer">
    TrafficIQ | Built using Python, Scikit-learn and Streamlit
</div>
""", unsafe_allow_html=True)
