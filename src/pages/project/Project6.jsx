import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Project6() {
  const [meal, setMeal] = useState(null);

  const getData = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/random.php"
      );
      setMeal(response.data.meals[0]); // one meal
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  if (!meal) return <p className="p-5">Loading...</p>;

  // Collect ingredients & measures (1–20)
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push({ ingredient, measure });
    }
  }

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded-xl shadow-lg">
      {/* Title & Image */}
      <h1 className="text-3xl font-bold mb-2">{meal.strMeal}</h1>
      <p className="text-gray-600 mb-2">
        <b>Alternate:</b> {meal.strMealAlternate || "N/A"}
      </p>
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full max-w-lg rounded-lg mb-4"
      />

      {/* Info */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <p>
          <b>Category:</b> {meal.strCategory}
        </p>
        <p>
          <b>Area:</b> {meal.strArea}
        </p>
        <p>
          <b>Tags:</b> {meal.strTags || "N/A"}
        </p>
        <p>
          <b>Creative Commons Confirmed:</b>{" "}
          {meal.strCreativeCommonsConfirmed || "N/A"}
        </p>
        <p>
          <b>Date Modified:</b> {meal.dateModified || "N/A"}
        </p>
      </div>

      {/* Ingredients */}
      <h2 className="text-2xl font-semibold mt-6 mb-2">Ingredients</h2>
      <ul className="list-disc pl-6">
        {ingredients.map((item, idx) => (
          <li key={idx}>
            {item.ingredient} — {item.measure}
          </li>
        ))}
      </ul>

      {/* Instructions */}
      <h2 className="text-2xl font-semibold mt-6 mb-2">Instructions</h2>
      <p className="whitespace-pre-line text-gray-700">
        {meal.strInstructions}
      </p>

      {/* Links */}
      <div className="mt-6 space-y-2">
        {meal.strYoutube && (
          <p>
            <a
              href={meal.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline"
            >
              Watch on YouTube
            </a>
          </p>
        )}
        {meal.strSource && (
          <p>
            <a
              href={meal.strSource}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline"
            >
              Source
            </a>
          </p>
        )}
        {meal.strImageSource && (
          <p>
            <a
              href={meal.strImageSource}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline"
            >
              Image Source
            </a>
          </p>
        )}
      </div>

      {/* Button for new meal */}
      <button
        onClick={getData}
        className="mt-6 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
      >
        Get Another Meal
      </button>
    </div>
  );
}
