import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Meal() {
  const { id } = useParams();
  const [data, setData] = useState();

  const getData = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/lookup.php",
        {
          params: { i: id },
        }
      );
      setData(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="p-5 px-5">
      {data &&
        data.meals.map((meal) => {
          const youtuekey = meal.strYoutube.split("=")[1];
          return (
            <div key={meal.idMeal} className="space-y-5">
              <h1 className="text-2xl font-bold">{meal.strMeal}</h1>
              <div className="flex gap-10 text-gray-600">
                <p>Area: {meal.strArea}</p>
                <p>Category: {meal.strCategory}</p>
              </div>
              <div className="grid grid-cols-2 max-md:grid-cols-1 gap-5 ">
                <img
                  className=" h-[400px] w-full rounded-lg object-cover"
                  src={meal.strMealThumb}
                  alt=""
                />
                <iframe
                  className="h-[400px] w-full rounded-lg"
                  src={`https://www.youtube.com/embed/${youtuekey}`}
                ></iframe>
              </div>

              <div className=" flex gap-10">
                <div>
                  <h1 className="text-2xl font-bold mb-2">Ingredients</h1>
                  {Object.keys(meal).map((mealkey) => {
                    if (mealkey.includes("strIngredient")) {
                      return <p key={mealkey}>{meal[mealkey]}</p>;
                    }
                  })}
                </div>
                <div>
                  <h1 className="text-2xl font-bold mb-2">Measures</h1>
                  {Object.keys(meal).map((mealkey) => {
                    if (mealkey.includes("strMeasure")) {
                      return <p key={mealkey}>{meal[mealkey]}</p>;
                    }
                  })}
                </div>
              </div>
              <p>{meal.strInstructions}</p>
              <h1 className="text-2xl font-bold mb-2">
                Source:{" "}
                <a
                  className="text-purple-600 text-lg"
                  href={meal.strSource}
                  target="_blank"
                >
                  &nbsp; Visit the Source
                </a>
              </h1>
            </div>
          );
        })}
    </div>
  );
}
