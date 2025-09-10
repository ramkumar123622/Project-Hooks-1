import axios from "axios";
import { useEffect, useState } from "react";

export default function Project2() {
  const [meals, setMeals] = useState([]);

  const getData = async () => {
    try {
      // Step 1: Get all meals in category
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood"
      );

      // Step 2: Fetch details for each meal
      const detailedMeals = await Promise.all(
        response.data.meals.map(async (meal) => {
          const detailRes = await axios.get(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`
          );
          return detailRes.data.meals[0]; // full meal details
        })
      );

      setMeals(detailedMeals);
    } catch (err) {
      console.log("Error fetching data:", err);
    } 
  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="grid grid-cols-2 gap-6 p-6">
      {meals.map((meal) => (
        <div key={meal.idMeal} className="border rounded-xl shadow-md p-4">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="rounded-lg w-full"
          />
          <h1 className="font-bold text-xl mt-3">{meal.strMeal}</h1>

          {meal.strMealAlternate && (
            <h2 className="italic text-gray-600">
              Alternate: {meal.strMealAlternate}
            </h2>
          )}

          <p className="mt-2 text-sm text-gray-700 whitespace-pre-line">
            {meal.strInstructions}
          </p>

          {meal.strTags && (
            <p className="mt-2">
              <b>Tags:</b> {meal.strTags}
            </p>
          )}

          {meal.strSource && (
            <a
              href={meal.strSource}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline block mt-2"
            >
              Recipe Source
            </a>
          )}

          {meal.strImageSource && (
            <a
              href={meal.strImageSource}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline block mt-2"
            >
              Image Source
            </a>
          )}

          {meal.strYoutube && (
            <a
              href={meal.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-600 underline block mt-2"
            >
              Watch on YouTube
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
