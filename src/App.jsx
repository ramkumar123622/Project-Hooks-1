// import React from "react";
// import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
// import ToggleText from "./components/ToggleText";
// import InputSaver from "./components/InputSaver";
// import RandomNumber from "./components/RandomNumber";
// import Layout from "./Layout";
// import { Children } from "react";

// export default function App() {
//   const router = createBrowserRouter([
//     {
//       path: "/",
//       element: <Layout />,
//       children: [
//         { index: true, element: <ToggleText /> },
//         { path: "inputsaver", element: <InputSaver /> },
//         { path: "randomnumber", element: <RandomNumber /> },
//       ],
//     },
//   ]);

//   return (
//     <div>
//       <RouterProvider router={router} />
//     </div>
//   );
// }

// import React from "react";
// import Header from "./components/Header";
// import { createBrowserRouter } from "react-router-dom";
// import Home from "./pages/home/Home";

// export default function App() {
//   return (
//     <div>
//       <Home />
//     </div>
//   );
// }

// import { Button } from "@heroui/button";
// import React, { useRef } from "react";

// export default function App() {
//   const ref = useRef();
//   return (
//     <div>
//       <Button
//         onPress={() => {
//           ref.current.scrollIntoView({
//             Behaviour: "smooth",
//           });
//         }}
//       >
//         Footer
//       </Button>
//       <h1>About</h1>
//       <p>
//         Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi ipsum,
//         consequuntur debitis alias qui rerum eligendi temporibus amet labore
//         nostrum velit maiores culpa nesciunt vitae ratione facere quos eum vel
//         iure cupiditate et. Molestias nulla nihil, dolorem dolore minus
//         recusandae. Necessitatibus facilis, exercitationem ipsa minus cum
//         reprehenderit beatae fugiat sit! Vel est libero fuga. Dolor distinctio
//         enim veritatis eaque architecto, odio minima, ea, laudantium sapiente
//         perspiciatis fuga aspernatur! In iure exercitationem fugit doloribus vel
//         repellendus ea minima provident praesentium at delectus odio,
//         accusantium consequatur obcaecati labore a perferendis voluptates,
//         suscipit alias ipsam magni tempora tenetur? A consectetur porro ducimus
//         veritatis suscipit! Nobis quae vitae iure quisquam similique unde earum
//         iusto ducimus, totam dolorem aspernatur, eum recusandae eaque itaque
//         blanditiis laborum amet repellat porro. Similique minus voluptatum
//         reiciendis culpa dolorum doloremque consequatur, ad nisi explicabo
//         pariatur illum repudiandae nobis saepe nihil molestias ipsum quis
//         suscipit sed numquam maiores ea ex minima laborum. Culpa, dolorum
//         aliquam. Natus perferendis ducimus aspernatur exercitationem fugiat in
//         voluptas, laboriosam labore accusamus expedita odio doloremque illum
//         asperiores corporis sint minima. Neque quasi at aspernatur quia
//         suscipit. Dolorem modi, rerum vitae quae repellat assumenda, autem
//         nostrum, mollitia ipsam pariatur animi blanditiis id consequuntur
//         architecto enim. Quaerat incidunt optio enim reiciendis expedita. Rerum
//         quos animi quis officia minus aliquid vitae deserunt voluptatibus,
//         beatae inventore veniam dolores non quam, architecto perspiciatis
//         numquam ratione? Laboriosam quod minima voluptatum ad minus, ea neque
//         dolorem nam culpa nobis, et consectetur impedit cumque omnis commodi
//         sapiente vel possimus odit. Magnam doloribus eius autem, aspernatur,
//         excepturi pariatur asperiores nulla unde iste aut nostrum
//         exercitationem, voluptatum quaerat sint ad itaque molestias nesciunt
//         quas. Minima ipsam assumenda, suscipit eum distinctio eveniet tenetur
//         ipsa et porro nihil! Ipsam nisi incidunt ipsum cupiditate nobis neque
//         quas. Rerum, repudiandae accusamus. Similique id incidunt reprehenderit
//         omnis quae, eveniet, excepturi, adipisci placeat ullam obcaecati nobis!
//         Velit veniam eum ipsum quisquam repellat perferendis, blanditiis sint
//         nostrum iure deleniti nisi vero vel? Maxime voluptatem totam tenetur
//         obcaecati nobis distinctio non, dolorem dicta amet suscipit ipsam.
//         Debitis error inventore minima vero sequi omnis libero, odio modi
//         incidunt quasi eius a voluptatum animi perferendis illum necessitatibus
//         natus consequuntur repudiandae. Repellat atque voluptas ipsa odit
//         pariatur incidunt rem praesentium a cumque iusto fuga commodi, nulla
//         rerum laboriosam facilis quae autem neque explicabo quia quisquam quis
//         nihil! Labore ut temporibus exercitationem reprehenderit deleniti ea
//         minima minus velit quidem nulla cupiditate inventore, vero expedita
//         perferendis, ad consequuntur architecto, error a sit maiores tempora?
//         Debitis, molestias in voluptatum non, architecto illum assumenda, magni
//         hic nesciunt magnam dolorem quaerat nemo consequatur voluptatibus nulla
//         alias laboriosam enim omnis minima. Quas harum hic minima modi! Tempore,
//         adipisci! Cum assumenda incidunt quaerat ipsa placeat expedita fuga
//         molestias ad voluptates impedit cumque atque hic, minus esse, vero iure!
//         Voluptas qui commodi nemo quasi id aperiam aliquid, excepturi eum
//         consequuntur laboriosam, eius, facilis alias ad porro ducimus ex ut sit
//         aspernatur beatae optio! Libero fugiat eligendi eos ipsa exercitationem
//         amet vero, animi rerum esse adipisci dignissimos non? Animi nihil
//         voluptate ut maiores ullam! Eligendi, quo facilis.
//       </p>
//       <h1>Contact</h1>
//       <p>
//         Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis
//         perspiciatis, tempora, consequuntur porro ullam quis eveniet animi
//         eligendi id odit labore expedita? Placeat, sunt. Perferendis excepturi
//         rerum deserunt porro quo numquam saepe animi distinctio ex perspiciatis.
//         Inventore id, asperiores aliquam rerum nesciunt tempora sequi dolorem
//         necessitatibus sit recusandae omnis, corrupti, quam culpa illum libero
//         nulla modi dolore reiciendis. Nulla quo deleniti non commodi pariatur
//         sunt veritatis, quidem dolor voluptatibus aliquam maiores nihil sed vero
//         natus, explicabo sequi similique corrupti? Tenetur vel obcaecati
//         deserunt deleniti dicta iusto necessitatibus iste at quisquam earum
//         ducimus non maiores cumque eius natus odio sequi, aut iure commodi
//         voluptatibus quae consequatur libero facere eos? Sed a corporis minus
//         omnis incidunt id repudiandae labore nemo excepturi ex mollitia tenetur
//         error aliquam beatae temporibus earum adipisci rerum quod, cum
//         consequatur repellat. Ratione, harum sit velit maiores quis corporis
//         reiciendis temporibus incidunt error aut hic eos cupiditate repudiandae
//         deleniti vero libero explicabo nam delectus dolorem odio. Magnam
//         accusantium veniam blanditiis soluta in natus quasi, hic labore quo quis
//         pariatur reprehenderit, sit eos enim, harum voluptatum! Tempora eaque
//         debitis itaque natus corrupti, sequi mollitia obcaecati et veritatis,
//         molestiae non, quaerat accusantium saepe eveniet ad dolorum alias illum
//         aperiam quis fugit officiis nostrum optio. Laudantium dignissimos
//         deserunt vero perspiciatis excepturi ex, vitae, beatae dolore ipsa ea
//         libero, pariatur voluptates similique voluptatem magnam debitis nemo
//         architecto explicabo dolor itaque amet repellendus accusantium. Aliquid
//         dolores necessitatibus, tempore vitae doloremque beatae ratione
//         officiis. Illo dolor iusto fugiat reprehenderit quisquam a adipisci
//         eligendi eos assumenda, voluptatibus architecto error, facilis dolores
//         neque. Cupiditate laudantium mollitia sed quis magni odio aliquam
//         nostrum, nam iure eveniet quasi, perspiciatis aperiam. Necessitatibus
//         suscipit quo sapiente quos? Aliquid provident perferendis porro,
//         repudiandae harum sapiente consequuntur aliquam, ab exercitationem
//         doloribus necessitatibus quisquam. Similique eaque inventore deleniti?
//         Cum dignissimos nulla quod excepturi explicabo esse quaerat
//         necessitatibus inventore sapiente iste nesciunt deleniti ullam sed ea
//         distinctio illum, ipsum maxime vero libero laborum adipisci! Nisi
//         eligendi itaque veniam distinctio quos autem eos accusantium? Deserunt
//         iure fuga non veniam provident laboriosam cum dolore quam quaerat, qui
//         consequuntur adipisci harum delectus dolorem, iusto consequatur animi
//         expedita quod veritatis dolores beatae error nihil eius. Sit, molestias
//         iure labore, odit excepturi, expedita est architecto dolorum omnis ex
//         harum illo eaque. Rem aut ex magnam alias repellat quisquam id hic et
//         eos consequatur architecto aperiam accusantium, dolorem expedita itaque
//         magni laborum neque? Et sit nihil quas repellat reiciendis quae nam?
//       </p>
//       <h1 ref={ref}>Footer</h1>
//       <p>
//         Lorem ipsum, dolor sit amet consectetur adipisicing elit. Numquam
//         dolorem voluptas ipsa aut corporis culpa fugit laborum quisquam
//         voluptates esse distinctio amet, error harum atque eos impedit id
//         expedita cupiditate? Facere nulla est, cum laborum debitis maxime
//         repudiandae perspiciatis aspernatur nemo quaerat consectetur? Corrupti
//         odit ducimus omnis itaque unde quos libero, qui iste ut, nemo odio
//         delectus quae a numquam consequuntur, dolore commodi tempore officia
//         adipisci ipsam harum similique. Repudiandae ullam magnam necessitatibus
//         aut reiciendis sunt error vitae amet! Asperiores nobis provident fugit
//         quis optio quam ut ad temporibus, qui consectetur incidunt vel harum
//         esse vero molestias possimus tenetur nihil iure velit laudantium fugiat
//         maxime quae perspiciatis! Corrupti quos itaque perspiciatis harum quod
//         porro recusandae mollitia? Est dolor quibusdam quod, perspiciatis
//         voluptate impedit quae ut porro! Quas illum aspernatur quisquam tenetur
//         aperiam eum fugiat earum, dolorum sed eligendi provident officia esse
//         eveniet tempore commodi. Voluptates libero assumenda aliquam, nihil
//         distinctio repudiandae! Libero nihil beatae optio quidem autem at
//         adipisci asperiores ducimus placeat, accusantium labore reprehenderit,
//         recusandae natus unde fuga? Exercitationem provident atque deserunt
//         optio quis, numquam nihil repellendus cumque nulla nisi! Nulla
//         consequuntur similique odit qui, maxime dolorem necessitatibus ipsam
//         repellendus repudiandae id quia animi, deserunt quas nam? Non dolorum ea
//         repellat mollitia quidem debitis dolore quae numquam libero modi
//         veritatis, minima rem. Facilis, quos minus recusandae quibusdam,
//         accusantium aperiam laborum possimus a, vitae dolorem blanditiis
//         obcaecati perferendis asperiores! Itaque, vitae perspiciatis recusandae
//         quo quos cumque delectus a accusamus facere ipsam aliquid nobis
//         accusantium iure repellat ex explicabo voluptates ea illum ad quis, ut
//         vel obcaecati dolorem fugiat! Tempore blanditiis dignissimos fugiat
//         repellat enim a sunt aliquam! Saepe sint autem molestiae assumenda
//         numquam fugiat magni pariatur dolore suscipit odio. Doloribus nobis quas
//         magnam quisquam ullam. Nesciunt dolor accusamus dignissimos nobis eos
//         quos impedit ab odit excepturi molestiae dolore omnis temporibus autem
//         nam minus quod, et assumenda modi nulla iure rerum! Quisquam iste,
//         vitae, quas natus minus reprehenderit deserunt quam aliquam nesciunt
//         facilis possimus eos. Reprehenderit unde labore magni iusto sit? Dolore
//         impedit unde officia tenetur, ipsum iste laboriosam labore aut dicta
//         culpa aliquam ducimus earum modi maiores sapiente veniam, fugiat
//         perferendis natus velit magnam doloribus quasi atque deserunt. Vel et
//         blanditiis voluptatibus temporibus aperiam quam laudantium veniam quae
//         officiis necessitatibus tenetur culpa enim quidem odio quis voluptas
//         ducimus qui minus minima distinctio, repellendus ad voluptatum officia
//         possimus! Iure est doloremque architecto dolorem quisquam vitae corporis
//         veniam similique, eius accusantium suscipit.
//       </p>
//     </div>
//   );
// }

// import { Button } from "@heroui/button";
// import React, { useState } from "react";

// export default function App() {
//   const [data, setData] = useState([]);
//   const handleSubmit = () => {
//     e.preventDefault();
//   };

//   return (
//     <div className="p- max-w-[300px]">
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input
//           onChange={(e) => {
//             setData((prev) => e.target.value);
//           }}
//           label="email"
//           name="email"
//           className=" border w-full h-20"
//         />
//         <Button type="submit">Submit</Button>
//       </form>
//     </div>
//   );
// }

// import Reference from "./components/Reference";

// export default function App() {
//   return (
//     <div>
//       <Reference />
//     </div>
//   );
// }

// import { Button } from "@heroui/button";
// import React, { useRef } from "react";

// export default function App() {
//   const inputRef = useRef(null);
//   const h1Ref = useRef();
//   const inputHandle = () => {
//     inputRef.current.focus();
//     inputRef.current.style.color = "blue";
//     inputRef.current.placeholder = "Enter Password";
//     inputRef.current.value = "123456678";
//   };
//   const toggleHandle = () => {
//     if (inputRef.current.style.display != "none") {
//       inputRef.current.style.display = "none";
//     } else {
//       inputRef.current.style.display = "inline";
//     }
//   };
//   const h1Refe = () => {
//     h1Ref.current.style.color = "red";
//   };
//   return (
//     <div className="flex flex-col gap-10 w-40 justify-center mx-auto text-center">
//       <h1>UseRef</h1>
//       <Button onClick={toggleHandle}>Toggle</Button>
//       <input
//         ref={inputRef}
//         type="text"
//         placeholder="Enter your Name"
//         className="p-3 border"
//       />
//       <Button onClick={inputHandle}>Focus on input Field</Button>

//       <h1 ref={h1Ref} className="text-2xl">
//         Change text Color use of useRef
//       </h1>
//       <Button onClick={h1Refe}>change text color</Button>
//     </div>
//   );
// }

// import { Button, Input } from "@heroui/react";
// import { Formik } from "formik";
// import { useState } from "react";
// import { v4 as uuidv4 } from "uuid";

// export default function App() {
//   const [data, setData] = useState([]);

//   const handleDelete = (id) => {
//     setData((prev) => prev.filter((user) => user.id !== id));
//   };

//   return (
//     <div className="p-5 max-w-[300px]">
//       <Formik
//         initialValues={{
//           username: "",
//         }}
//         onSubmit={(val, { resetForm }) => {
//           setData((prev) => [
//             ...prev,
//             {
//               username: val.username,
//               id: uuidv4(),
//             },
//           ]);
//           resetForm();
//         }}
//       >
//         {({ handleChange, handleSubmit, values }) => {
//           return (
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div>
//                 <Input
//                   onChange={handleChange}
//                   size="sm"
//                   value={values.username}
//                   variant="bordered"
//                   label="Username"
//                   name="username"
//                 />
//               </div>

//               <Button type="submit">Submit</Button>
//             </form>
//           );
//         }}
//       </Formik>

//       {data.map((user, index) => {
//         return (
//           <div className="mt-5" key={index}>
//             <div className="flex justify-between">
//               <h1>{user.username}</h1>
//               <Button
//                 onPress={() => handleDelete(user.id)}
//                 size="sm"
//                 color="warning"
//                 isIconOnly
//               >
//                 <i className="fa-solid fa-trash"></i>
//               </Button>
//             </div>

//             <hr />
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// }

// import Project2 from "./pages/project/Project2";
// import Project3 from "./pages/project/Project3";
// import Project4 from "./pages/project/Project4";
// import Project5 from "./pages/project/Project5";
// import Project6 from "./pages/project/Project6";

// export default function App() {
//   return (
//     <div>
//       <Project6 />
//     </div>
//   );
// }

// import { useState } from "react";
// import Card from "./components/Card";

// export default function App() {
//   const [name, setName] = useState("");
//   return (
//     <div>
//       <Card name={name} setName={setName} />
//       <p className="ml-25 mt-5 p-2 font-semibold">
//         I am inside Parent Components and Value is: {name}
//       </p>
//     </div>
//   );
// }
