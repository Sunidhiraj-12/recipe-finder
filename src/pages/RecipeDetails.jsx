import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecipes } from "../Redux/slice/RecipySlice";


const RecipeDetails = () => {
  const { idMeal } = useParams();
  const dispatch = useDispatch();

  const { recipes, loading, error } = useSelector(
    (state) => state.recipy
  );

  // 🔁 If user refreshes details page
  useEffect(() => {
    if (recipes.length === 0) {
      dispatch(fetchRecipes());
    }
  }, [dispatch, recipes.length]);

  const recipe = recipes.find(
    (item) => item.idMeal === idMeal
  );

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (!recipe) return <p className="text-center mt-10">Recipe not found</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow">
        
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full rounded mb-4"
        />

        <h1 className="text-3xl font-bold mb-2">{recipe.strMeal}</h1>

        <p className="text-gray-600 mb-2">
          <strong>Category:</strong> {recipe.strCategory}
        </p>

        <p className="text-gray-600 mb-2">
          <strong>Area:</strong> {recipe.strArea}
        </p>

        {recipe.strYoutube && (
          <a
            href={recipe.strYoutube}
            target="_blank"
            rel="noreferrer"
            className="text-white mb-4 inline-block outline-2 p-3 rounded bg-red-500 font-bold text-xl"
          >
            Watch Cooking Video
          </a>
        )}

        <h2 className="text-xl font-semibold mt-6 mb-2">
          Instructions
        </h2>
        <p className="text-gray-700 whitespace-pre-line">
          {recipe.strInstructions}
        </p>

        <Link
          to="/recipes"
          className="inline-block mt-6 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Back to Recipes
        </Link>
      </div>
    </div>
  );
};

export default RecipeDetails;
