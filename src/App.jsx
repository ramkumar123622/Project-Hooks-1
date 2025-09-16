import Categories from "./categories/Categories";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./components/RootLayout";
import CategoryItems from "./category-items/CategoryItems";
import Meal from "./meal/Meal";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />, // ✅ comma was missing here
      children: [
        {
          index: true,
          element: <Categories />,
        },
        {
          path: "category-items/:name",
          element: <CategoryItems />,
        },
        {
          path: "meal/:id",
          element: <Meal />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}
