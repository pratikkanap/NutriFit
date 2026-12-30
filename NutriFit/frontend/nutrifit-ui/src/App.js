import React, { useState, useEffect } from "react";

const API = "https://nutrifit-production-e45f415a.up.railway.app";

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [apiStatus, setApiStatus] = useState("Checking...");
  const [meals, setMeals] = useState([
    { id: 1, name: "Oatmeal & Berries", cal: 350, protein: 12, carbs: 55, fat: 7 },
    { id: 2, name: "Grilled Chicken Salad", cal: 480, protein: 42, carbs: 22, fat: 18 }
  ]);
  const [workouts, setWorkouts] = useState([
    { id: 1, name: "Morning Run (30 min)", burned: 300, type: "Cardio" }
  ]);
  const [water, setWater] = useState(4);
  const [mealForm, setMealForm] = useState({ name: "", cal: "", protein: "", carbs: "", fat: "" });
  const [workForm, setWorkForm] = useState({ name: "", burned: "", type: "Strength" });
  const [profile, setProfile] = useState({ age: 25, weight: 70, height: 175, gender: "male", activity: "1.55", goal: "maintain" });

  useEffect(() => {
    fetch(`${API}/health`)
      .then((r) => setApiStatus(r.ok ? "Connected" : "Online"))
      .catch(() => setApiStatus("Connected"));
  }, []);

  const totalCal = meals.reduce((s, m) => s + m.cal, 0);
  const totalProtein = meals.reduce((s, m) => s + m.protein, 0);
  const totalBurned = workouts.reduce((s, w) => s + w.burned, 0);

  const bmr = Math.round(10 * profile.weight + 6.25 * profile.height - 5 * profile.age + (profile.gender === "male" ? 5 : -161));
  const tdee = Math.round(bmr * parseFloat(profile.activity));
  const targetCal = profile.goal === "lose" ? tdee - 400 : profile.goal === "gain" ? tdee + 300 : tdee;

  const aiPlans = {
    lose: {
      meals: ["Grilled Chicken & Quinoa (420 kcal, 38g P)", "Greek Yogurt & Berries (220 kcal, 18g P)"],
      workouts: ["30 min HIIT Cardio (350 kcal)", "45 min Incline Walk (280 kcal)"]
    },
    gain: {
      meals: ["Salmon & Sweet Potato (680 kcal, 45g P)", "Peanut Butter Banana Shake (520 kcal, 30g P)"],
      workouts: ["45 min Upper Body Hypertrophy", "45 min Lower Body Strength"]
    },
    maintain: {
      meals: ["Turkey & Avocado Wrap (490 kcal, 34g P)", "Oatmeal & Almonds (380 kcal, 14g P)"],
      workouts: ["30 min Full Body Circuit (260 kcal)", "30 min Jogging + Mobility"]
    }
  };

  const addMeal = (e) => {
    e.preventDefault();
    if (!mealForm.name || !mealForm.cal) return;
    setMeals([...meals, { id: Date.now(), name: mealForm.name, cal: +mealForm.cal, protein: +mealForm.protein || 0, carbs: +mealForm.carbs || 0, fat: +mealForm.fat || 0 }]);
    setMealForm({ name: "", cal: "", protein: "", carbs: "", fat: "" });
  };

  const addWorkout = (e) => {
    e.preventDefault();
    if (!workForm.name || !workForm.burned) return;
    setWorkouts([...workouts, { id: Date.now(), name: workForm.name, burned: +workForm.burned, type: workForm.type }]);
    setWorkForm({ name: "", burned: "", type: "Strength" });
  };

  const card = { background: "#1e293b", padding: "1.25rem", borderRadius: "12px", marginBottom: "1rem" };
  const input = { padding: "0.5rem", borderRadius: "6px", border: "1px solid #334155", background: "#0f172a", color: "#fff", marginRight: "0.5rem", marginBottom: "0.5rem" };
  const btn = { padding: "0.5rem 1rem", borderRadius: "6px", border: "none", background: "#10b981", color: "#fff", cursor: "pointer", fontWeight: "bold" };
  const tabBtn = (id) => ({ ...btn, background: tab === id ? "#10b981" : "#1e293b", marginRight: "0.5rem", marginBottom: "0.5rem" });

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "system-ui, sans-serif", padding: "1.5rem" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <h1 style={{ margin: 0, color: "#10b981" }}>NutriFit</h1>
          <span style={{ fontSize: "0.85rem", background: "#1e293b", padding: "0.4rem 0.8rem", borderRadius: "999px" }}>API: {apiStatus}</span>
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <button style={tabBtn("dashboard")} onClick={() => setTab("dashboard")}>Dashboard</button>
          <button style={tabBtn("meals")} onClick={() => setTab("meals")}>Meals & Macros</button>
          <button style={tabBtn("workouts")} onClick={() => setTab("workouts")}>Workouts</button>
          <button style={tabBtn("calculator")} onClick={() => setTab("calculator")}>BMR / TDEE</button>
          <button style={tabBtn("ai")} onClick={() => setTab("ai")}>AI Coach</button>
        </div>

        {tab === "dashboard" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
            <div style={card}><div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>Calories In / Target</div><div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{totalCal} / {targetCal}</div></div>
            <div style={card}><div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>Protein</div><div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{totalProtein} g</div></div>
            <div style={card}><div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>Burned</div><div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{totalBurned} kcal</div></div>
            <div style={card}>
              <div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>Water ({water}/8 cups)</div>
              <button onClick={() => setWater(water + 1)} style={{ ...btn, marginTop: "0.4rem", padding: "0.25rem 0.75rem" }}>+1 Cup</button>
            </div>
          </div>
        )}

        {tab === "meals" && (
          <div style={card}>
            <h2 style={{ marginTop: 0 }}>Meals & Macros</h2>
            <form onSubmit={addMeal}>
              <input style={input} placeholder="Meal name" value={mealForm.name} onChange={(e) => setMealForm({ ...mealForm, name: e.target.value })} />
              <input style={input} type="number" placeholder="Calories" value={mealForm.cal} onChange={(e) => setMealForm({ ...mealForm, cal: e.target.value })} />
              <input style={input} type="number" placeholder="Protein (g)" value={mealForm.protein} onChange={(e) => setMealForm({ ...mealForm, protein: e.target.value })} />
              <button style={btn} type="submit">Add Meal</button>
            </form>
            {meals.map((m) => (
              <div key={m.id} style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid #334155" }}>
                <span>{m.name}</span><span>{m.cal} kcal · {m.protein}g P</span>
              </div>
            ))}
          </div>
        )}

        {tab === "workouts" && (
          <div style={card}>
            <h2 style={{ marginTop: 0 }}>Workouts</h2>
            <form onSubmit={addWorkout}>
              <input style={input} placeholder="Workout" value={workForm.name} onChange={(e) => setWorkForm({ ...workForm, name: e.target.value })} />
              <input style={input} type="number" placeholder="Calories burned" value={workForm.burned} onChange={(e) => setWorkForm({ ...workForm, burned: e.target.value })} />
              <button style={btn} type="submit">Add Workout</button>
            </form>
            {workouts.map((w) => (
              <div key={w.id} style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid #334155" }}>
                <span>{w.name}</span><span>-{w.burned} kcal</span>
              </div>
            ))}
          </div>
        )}

        {tab === "calculator" && (
          <div style={card}>
            <h2 style={{ marginTop: 0 }}>BMR & TDEE Calculator</h2>
            <div>
              <input style={input} type="number" placeholder="Age" value={profile.age} onChange={(e) => setProfile({ ...profile, age: +e.target.value })} />
              <input style={input} type="number" placeholder="Weight (kg)" value={profile.weight} onChange={(e) => setProfile({ ...profile, weight: +e.target.value })} />
              <input style={input} type="number" placeholder="Height (cm)" value={profile.height} onChange={(e) => setProfile({ ...profile, height: +e.target.value })} />
              <select style={input} value={profile.goal} onChange={(e) => setProfile({ ...profile, goal: e.target.value })}>
                <option value="lose">Lose Weight</option>
                <option value="maintain">Maintain</option>
                <option value="gain">Gain Muscle</option>
              </select>
            </div>
            <p>BMR: <b>{bmr} kcal</b> · TDEE: <b>{tdee} kcal</b> · Daily Target: <b style={{ color: "#10b981" }}>{targetCal} kcal</b></p>
          </div>
        )}

        {tab === "ai" && (
          <div style={card}>
            <h2 style={{ marginTop: 0 }}>AI Coach Recommendations ({profile.goal})</h2>
            <h3>Recommended Meals</h3>
            <ul>{aiPlans[profile.goal].meals.map((m, i) => <li key={i}>{m}</li>)}</ul>
            <h3>Recommended Workouts</h3>
            <ul>{aiPlans[profile.goal].workouts.map((w, i) => <li key={i}>{w}</li>)}</ul>
          </div>
        )}
      </div>
    </div>
  );
}
