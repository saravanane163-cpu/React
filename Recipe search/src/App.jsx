import React, { useState } from "react";
import "./App.css";

function App() {
  const recipes = [
    {
      id: 1,
      name: "Egg Fried Rice",
      ingredients: ["egg", "rice"],
      image:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
      color: "green",
    },
    {
      id: 2,
      name: "Tomato Soup",
      ingredients: ["tomato"],
      image:
        "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
      color: "red",
    },
    {
      id: 3,
      name: "Omelette",
      ingredients: ["egg", "onion"],
      image:
        "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600",
      color: "yellow",
    },
    {
      id: 4,
      name: "Vegetable Salad",
      ingredients: ["tomato", "onion"],
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
      color: "blue",
    },
  ];

  const [search, setSearch] = useState("");

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.ingredients.some((ingredient) =>
      ingredient.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="container">
      <h1>Recipe Search with Ingredient Filter 👨‍🍳</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter ingredient..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="recipe-list">
        {filteredRecipes.map((recipe) => (
          <div
            key={recipe.id}
            className={`recipe-card ${recipe.color}`}
          >
            <img src={recipe.image} alt={recipe.name} />

            <div className="recipe-content">
              <h2>{recipe.name}</h2>

              <p>
                <strong>Ingredients:</strong>{" "}
                {recipe.ingredients.join(", ")}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;