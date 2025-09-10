// import axios from "axios";
// import React from "react";

// export default function CreateSychronous() {
//   // const data = axios.get("www.themealdb.com/api/json/v1/1/randomselection.php");

//   // data
//   //   .then((val) => {
//   //     console.log(val.data);
//   //   })
//   //   .catch((err) => {});
//   // const data = new Promise((resolve, reject) => {
//   //   setTimeout(() => {
//   //     reject("somethimg went wrong");
//   //   }, 5000);
//   // });
//   // data
//   //   .then((val) => {
//   //     console.log(val);
//   //   })
//   //   .catch((error) => {
//   //     console.log(error);
//   //   });
//   // console.log("hello");
//   // console.log(data);
//   return <div></div>;
// }

import { useEffect, useState } from "react";

export default function CreateSynchronous() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("www.themealdb.com/api/json/v1/1/list.php?c=list") // replace with your API
      .then((res) => res.json())
      .then((json) => {
        console.log("API Data:", json); // should show in console
        setData(json);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []); // [] makes sure it runs only once when component mounts

  return (
    <div>
      <h1>Fetched Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
