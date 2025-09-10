import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Project1() {
  const [data, setData] = useState();
  const getData = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
      );
      setData(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getData();
  }, []);
  console.log(data);
  return (
    <div>
      <h1 className="text-center mt-5 font-bold text-5xl">Project-1</h1>
      <div className="grid grid-cols-[400px_400px_400px] p-10 gap-10 justify-around ">
        {data?.categories?.map((category) => (
          <div key={category.idCategory} className="space-y-5 border-2">
            <img
              className="  h-50 w-50"
              src={category.strCategoryThumb}
              alt={category.strCategory}
            />
            <h1 className="text-4xl font-bold">{category.strCategory}</h1>
            <p className=" text-xl">{category.strCategoryDescription}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
