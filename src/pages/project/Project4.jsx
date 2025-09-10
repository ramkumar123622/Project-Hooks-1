import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Project4() {
  const [meals, setMeals] = useState([]);

  const getData = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
      );
      setMeals(response.data.meals); // ✅ Correct
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  console.log(meals);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-5 text-center  ">Meal Areas</h1>
      <div className="p-5 grid grid-cols-4 gap-5">
        {meals?.map((area, index) => (
          <div
            key={index}
            className="border p-3 rounded-lg shadow mb-2 bg-gray-50"
          >
            <h2 className="text-lg font-semibold text-blue-600 ">
              {area.strArea}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}
