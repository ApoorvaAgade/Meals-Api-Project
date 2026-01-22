import { useState } from "react";
import axios from "axios";

function App() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showMeals, setShowMeals] = useState(false);

const fetchMeals = () => {
  setLoading(true);
  setShowMeals(true);

  axios
    .get("http://localhost:8080/api/meals")
    .then((response) => {
      setMeals(response.data.meals ?? []);
      setLoading(false);
    })
    .catch((err) => {
      console.error("Error fetching meals:", err);
      setLoading(false);
    });
};


  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Meals</h1>

      <button onClick={fetchMeals} style={{ padding: "8px 16px" }}>
        Get Recipe
      </button>

      {loading && <p>Loading...</p>}

      {showMeals && !loading && meals.length === 0 && (
        <p>No meals found</p>
      )}

      {showMeals &&
        meals.map((meal) => (
          <div key={meal.idMeal} style={{ marginTop: "20px" }}>
            <h2>{meal.strMeal}</h2>

            <p>
              <strong>Category:</strong> {meal.strCategory}
            </p>

            <p><strong>Instructions:</strong></p>
            <ol>
              {meal.strInstructions
                .split(".")
                .filter((step) => step.trim() !== "")
                .map((step, index) => (
                  <li key={index}>{step.trim()}.</li>
                ))}
            </ol>
          </div>
        ))}
    </div>
  );
}

export default App;
