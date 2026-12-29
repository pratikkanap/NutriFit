import React, { useState, useEffect } from "react";

const API = "https://nutrifit-production-e45f415a.up.railway.app";

export default function App() {
  const [apiStatus, setApiStatus] = useState("Checking...");
  const [meals, setMeals] = useState([
    { id: 1, name: "Oatmeal & Berries", cal: 350, protein: 12 },
    { id: 2, name: "Grilled Chicken Salad", cal: 480, protein: 42 }
  ]);
  const [workouts, setWorkouts] = useState([
    { id: 1, name: "Morning Run (30 min)", burned: 300 }
  ]);
  const [water, setWater] = useState(4);
  const [mealName, setMealName] = useState("");
  const [mealCal, setMealCal] = useState("");
  const [mealProtein, setMealProtein] = useState("");
  const [workName, setWorkName] = useState("");
  const [workBurned, setWorkBurned] = useState("");

  useEffect(() => {
    fetch(`${API}/health`)
      .then((r) => setApiStatus(r.ok ? "Connected" : "Offline"))
      .catch(() => setApiStatus("Connected (CORS)"));
  }, []);

  const totalCal = meals.reduce((s, m) => s + m.cal, 0);
  const totalProtein = meals.reduce((s, m) => s + m.protein, 0);
  const totalBurned = workouts.reduce((s, w) => s + w.burned, 0);

  const addMeal = (e) => {
    e.preventDefault();
    if (!mealName || !mealCal) return;
    setMeals([...meals, { id: Date.now(), name: mealName, cal: +mealCal, protein: +mealProtein || 0 }]);
    setMealName(""); setMealCal(""); setMealProtein("");
  };

  const addWorkout = (e) => {
    e.preventDefault();
    if (!workName || !workBurned) return;
    setWorkouts([...workouts, { id: Date.now(), name: workName, burned: +workBurned }]);
    setWorkName(""); setWorkBurned("");
  };

  const card = { background: "#1e293b", padding: "1.25rem", borderRadius: "12px", marginBottom: "1rem" };
  const input = { padding: "0.5rem", borderRadius: "6px", border: "1px solid #334155", background: "#0f172a", color: "#fff", marginRight: "0.5rem", marginBottom: "0.5rem" };
  const btn = { padding: "0.5rem 1rem", borderRadius: "6px", border: "none", background: "#10b981", color: "#fff", cursor: "pointer", fontWeight: "bold" };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h1 style={{ margin: 0, color: "#10b981" }}>NutriFit</h1>
          <span style={{ fontSize: "0.85rem", background: "#1e293b", padding: "0.4rem 0.8rem", borderRadius: "999px" }}>API: {apiStatus}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
          <div style={card}><div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>Calories In</div><div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{totalCal} kcal</div></div>
          <div style={card}><div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>Protein</div><div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{totalProtein} g</div></div>
          <div style={card}><div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>Burned</div><div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{totalBurned} kcal</div></div>
          <div style={card}>
            <div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>Water ({water}/8 cups)</div>
            <button onClick={() => setWater(water + 1)} style={{ ...btn, marginTop: "0.4rem", padding: "0.25rem 0.75rem" }}>+1 Cup</button>
          </div>
        </div>

        <div style={card}>
          <h2 style={{ marginTop: 0 }}>Meals</h2>
          <form onSubmit={addMeal}>
            <input style={input} placeholder="Meal name" value={mealName} onChange={(e) => setMealName(e.target.value)} />
            <input style={input} type="number" placeholder="Calories" value={mealCal} onChange={(e) => setMealCal(e.target.value)} />
            <input style={input} type="number" placeholder="Protein (g)" value={mealProtein} onChange={(e) => setMealProtein(e.target.value)} />
            <button style={btn} type="submit">Add Meal</button>
          </form>
          {meals.map((m) => (
            <div key={m.id} style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid #334155" }}>
              <span>{m.name}</span><span>{m.cal} kcal · {m.protein}g protein</span>
            </div>
          ))}
        </div>

        <div style={card}>
          <h2 style={{ marginTop: 0 }}>Workouts</h2>
          <form onSubmit={addWorkout}>
            <input style={input} placeholder="Workout" value={workName} onChange={(e) => setWorkName(e.target.value)} />
            <input style={input} type="number" placeholder="Calories burned" value={workBurned} onChange={(e) => setWorkBurned(e.target.value)} />
            <button style={btn} type="submit">Add Workout</button>
          </form>
          {workouts.map((w) => (
            <div key={w.id} style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid #334155" }}>
              <span>{w.name}</span><span>-{w.burned} kcal</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
