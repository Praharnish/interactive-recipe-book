// Auther:   Harnish Prajapati, Krish Patel
// Purpose:  To create the recipe card as well as the toggled favourite button.


import { useState } from "react";

const RecipeCard = ({ recipe }) => {
  const { name, ingredients, instructions, image } = recipe;
  const [isFavorite, setIsFavorite] = useState(recipe.isFavorite || false); // can persist initial state

  // will toggel the recipe as favourite.
  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="recipe-card">
      <div className="image-wrapper">
        <img src={image} alt={name} />

        {/* favourite button eith filled star for favourite one */}
        <button
          className={`favorite-btn ${isFavorite ? "active" : ""}`}
          onClick={toggleFavorite}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <h3>{name}</h3>

      <ul>
        {ingredients.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <p>{instructions}</p>
    </div>
  );
};

export default RecipeCard;
