import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Project3() {
  const [meals, setMeals] = useState([]);
  const getData = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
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
    <div className="grid grid-cols-2 gap-10">
      {meals?.map((ingredient) => (
        <div className=" border-2 " key={ingredient.idIngredient}>
          <h1 className="text-3xl text-center font-bold mt-5">
            {ingredient.strIngredient}
          </h1>
          <p className="p-5">
            {" "}
            <b>Description:</b>{" "}
            {ingredient.strDescription || " No description available"}
          </p>
          <p className="p-5">
            {" "}
            <b className="p-5">Type:</b> {ingredient.strType || "N/A"}
          </p>
        </div>
      ))}
    </div>
  );
}
