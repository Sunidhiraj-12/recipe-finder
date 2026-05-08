import React from "react";
import { useSelector } from "react-redux";
import RecipyCard from "../components/RecipyCard";

const Favorites = () => {
  const favorite = useSelector((state) => state.fav.favorite);

  if (favorite.length === 0) {
    return (
      <p className="text-center mt-10 text-gray-500">
        No favorite recipes added ❤️
      </p>
    );
  }

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {favorite.map((recipe) => (
        <RecipyCard key={recipe.idMeal} recipe={recipe} />
      ))}
    </div>
  );
};

export default Favorites;
