import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Project5() {
  const [meals, setMeals] = useState([]);
  const getData = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/list.php?c=list"
      );
      setMeals(response.data.meals);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getData();
  }, []);
  console.log(meals);
  return (
    <div className="p-5">
      <h1 className="p-5 text-center text-3xl mb-5">Meals Category</h1>
      <div className="grid grid-cols-4 gap-5 justify-between">
        {meals.map((category, index) => (
          <div
            className="border border-black p-3 text-blue-300 mb-3 bg-gray-50 rounded-2xl"
            key={index}
          >
            <h1>{category.strCategory}</h1>
          </div>
        ))}
      </div>
    </div>
  );
}
