import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import Signup from "./pages/Signup";
import RecipeDetails from "./pages/RecipeDetails";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import ProtectedRoute from "./components/ProtectedRoute";
import SearchRecipes from "./pages/SearchRecipes";

const myrouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      // 🔓 Public routes
      { index: true, element: <Login /> },
      { path: "signup", element: <Signup /> },

      // 🔐 Protected routes
      {
        element: <ProtectedRoute />,
        children: [
          { path: "home", element: <Home /> },
          { path: "recipes", element: <Recipes /> },
          { path: "search/:query", element: <SearchRecipes /> },
          { path: "recipeDetails/:idMeal", element: <RecipeDetails /> },
          { path: "favorites", element: <Favorites /> },
          { path: "about", element: <About /> },
        ],
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={myrouter} />;
};

export default App;
