// Auther:   Harnish Prajapati, Krish Patel
// Purpose:  To get the recipe data stored in the json file and pest it to the recipe card.



import React, { useState, useEffect } from 'react';
import recipesData from '../data/recipes.json';
import RecipeCard from './RecipeCard';
import { filterRecipes, sortRecipes, searchRecipes } from '../utils/recipefilter';

const RecipeList = ({ filterCriteria, sortKey, searchQuery }) => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    let updated = [...recipesData];
    if (filterCriteria) updated = filterRecipes(updated, filterCriteria);
    if (searchQuery) updated = searchRecipes(updated, searchQuery);
    if (sortKey) updated = sortRecipes(updated, sortKey);
    setRecipes(updated);
  }, [filterCriteria, sortKey, searchQuery]);

  return (
    <div className="recipe-list">
      {recipes.map(r => <RecipeCard key={r.id} recipe={r} />)}
    </div>
  );
};

export default RecipeList;