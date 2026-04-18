// Author: Harnish Prajapati, Krish Patel
// Purpose: Displays recipe card with favorite toggle and navigation to detail page

import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const RecipeCard = ({ recipe }) => {
  const navigate = useNavigate();
  const location = useLocation();


  const { id, title, name, instructions, image } = recipe;
  const recipeTitle = title || name;

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  const isFavorite = favorites.includes(id);

  // ⭐ Toggle favorite WITHOUT navigating
  const toggleFavorite = (e) => {
    e.stopPropagation(); // VERY IMPORTANT

    let updated;

    if (isFavorite) {
      updated = favorites.filter((favId) => favId !== id);
    } else {
      updated = [...favorites, id];
    }

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  // 👉 Navigate when card is clicked
  const handleCardClick = () => {
    navigate(`/recipes/${id}${location.search}`);
  };

  return (
    <div
      className="recipe-card"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${recipeTitle}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          handleCardClick();
        }
      }}
    >
      <div className="image-wrapper">
        {image && <img src={image} alt={recipeTitle} />}

        {/* ⭐ Favorite Button */}
        <button
          className={`favorite-btn ${isFavorite ? "active" : ""}`}
          onClick={toggleFavorite}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <h3>{recipeTitle}</h3>

      <p>
        {instructions.length > 100
          ? `${instructions.slice(0, 100)}...`
          : instructions}
      </p>

      {/* 👇 Button still visible, but uses same navigation */}
      <div className="mt-auto">
        <button
          className="btn btn-primary btn-sm"
          onClick={(e) => {
            e.stopPropagation(); // prevent double trigger
            handleCardClick();
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;