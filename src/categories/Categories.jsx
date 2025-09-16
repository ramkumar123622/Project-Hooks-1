import axios from "axios";
import { useEffect, useState } from "react";
import { Card, CardHeader, CardBody, Image } from "@heroui/react";
import { useNavigate } from "react-router-dom";

export default function Categories() {
  const [data, setData] = useState();
  const [load, setLoad] = useState();
  const [error, setError] = useState();
  const nav = useNavigate();
  const getData = async () => {
    setLoad(true);
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
      );
      setLoad(false);
      setData(response.data);
    } catch (error) {
      setLoad(false);
      setError(error.response.data);
    }
  };
  useEffect(() => {
    getData();
  }, []);
  if (load) return <h1 className="text-3xl">Loading..........</h1>;
  if (error) {
    return <div dangerouslySetInnerHTML={{ __html: error }} />;
  }
  return (
    <div className="px-5 py-3 grid gap-5 grid-cols-[repeat(auto-fit,minmax(270px,1fr))]">
      {data &&
        data.categories.map((cata) => {
          return (
            <Card
              isPressable
              onPress={() => nav(`/category-items/${cata.strCategory}`)}
              className="py-4 cursor-pointer"
              key={cata.idCategory}
            >
              <CardHeader className="pb-0 pt-2 px-4 flex-col items-start">
                <p className="text-tiny uppercase font-bold">Daily</p>
                <small className="text-default-500">12 Tracks</small>
                <h4 className="font-bold text-large">{cata.strCategory}</h4>
              </CardHeader>
              <CardBody className="overflow-visible py-2">
                <Image
                  alt="Card background"
                  className="object-cover rounded-xl"
                  src={cata.strCategoryThumb}
                  width={270}
                />
              </CardBody>
            </Card>
          );
        })}
    </div>
  );
}
