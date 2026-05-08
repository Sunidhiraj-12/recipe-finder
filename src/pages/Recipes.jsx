import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecipes } from "../Redux/slice/RecipySlice";
import RecipyCard from "../components/RecipyCard";

const Recipes = () => {
  const dispatch = useDispatch();
  const { recipes, loading, error } = useSelector((state) => state.recipy);

  useEffect(() => {
    dispatch(fetchRecipes(""));
  }, [dispatch]);

  if (loading) return <h2 className="text-center">Loading...</h2>;

  if (error) return <h2 className="text-center">{error}</h2>;

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {recipes.map((recipe) => (
        <RecipyCard key={recipe.idMeal} recipe={recipe} />
      ))}
    </div>
  );
};

export default Recipes;
