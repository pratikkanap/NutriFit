from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="NutriFit AI Service")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

class ProfileInput(BaseModel):
    age: int
    weight_kg: float
    height_cm: float
    gender: str = "male"
    activity_level: str = "moderate"
    goal: str = "maintain"

@app.get("/health")
def health():
    return {"status": "ok", "service": "nutrifit-ai"}

@app.post("/calculate-tdee")
def calculate_tdee(p: ProfileInput):
    bmr = 10 * p.weight_kg + 6.25 * p.height_cm - 5 * p.age + (5 if p.gender == "male" else -161)
    mult = {"sedentary": 1.2, "light": 1.375, "moderate": 1.55, "active": 1.725}.get(p.activity_level, 1.55)
    tdee = round(bmr * mult)
    target = tdee - 400 if p.goal == "lose" else (tdee + 300 if p.goal == "gain" else tdee)
    return {"bmr": round(bmr), "tdee": tdee, "target_calories": target, "protein_g": round(p.weight_kg * 1.8)}

@app.get("/recommend")
def recommend(goal: str = "maintain"):
    meals = {
        "lose": ["Grilled Chicken & Quinoa Bowl (420 kcal, 38g protein)", "Greek Yogurt & Berries (220 kcal, 18g protein)"],
        "gain": ["Salmon, Sweet Potato & Avocado (680 kcal, 45g protein)", "Peanut Butter Banana Shake (520 kcal, 30g protein)"],
        "maintain": ["Turkey & Avocado Wrap (490 kcal, 34g protein)", "Oatmeal with Almonds & Chia (380 kcal, 14g protein)"]
    }
    workouts = {
        "lose": ["30 min HIIT Cardio + Core (350 kcal)", "45 min Brisk Incline Walk (280 kcal)"],
        "gain": ["45 min Upper Body Hypertrophy (240 kcal)", "45 min Lower Body Strength (290 kcal)"],
        "maintain": ["30 min Full Body Circuit (260 kcal)", "30 min Jogging + Mobility (270 kcal)"]
    }
    return {"goal": goal, "meals": meals.get(goal, meals["maintain"]), "workouts": workouts.get(goal, workouts["maintain"])}
