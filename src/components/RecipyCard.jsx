import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeFavorite, saveFavorite } from "../Redux/slice/FavoriteSlice";

const RecipyCard = ({ recipe }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const favFood = useSelector(
    (state) => state.fav.favorite || []
  );

  const isFavorite = favFood.some(
    (j) => j.idMeal.toString() === recipe.idMeal.toString()
  );

  function handleClick() {
    if (isFavorite) {
      dispatch(removeFavorite(recipe.idMeal));
    } else {
      dispatch(saveFavorite(recipe));
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="w-full h-48 object-cover cursor-pointer"
      />

      <div className="p-4">
        <h2 className="text-lg font-semibold truncate">
          {recipe.strMeal}
        </h2>

        <p className="text-sm text-gray-500">
          {recipe.strArea} • {recipe.strCategory}
        </p>

        <div className="flex gap-2 mt-3 justify-between items-center">
          <button
            onClick={handleClick}
            className={`px-3 py-1 rounded text-white ${
              isFavorite ? "bg-red-500" : "bg-green-500"
            }`}
          >
            {isFavorite ? "Remove" : "Add Favorite"}
          </button>

          <button
            onClick={() => navigate(`/recipeDetails/${recipe.idMeal}`)}
            className="px-3 py-1 rounded bg-blue-500 text-white"
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipyCard;
