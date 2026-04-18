// Author: Harnish Prajapati, Krish Patel


import {
  Link,
  useParams,
  useNavigate,
  useLocation,
  useRouteLoaderData,
} from "react-router-dom";
import { useEffect, useState } from "react";
import { loadFavorites, saveFavorites } from "../utils/storage";

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const loaderData = useRouteLoaderData("root");
  const recipes = loaderData?.recipes || [];
  const recipe = recipes.find((item) => String(item.id) === String(id));

  const [favorites, setFavorites] = useState(() => {
    return loadFavorites();
  });

  useEffect(() => {
    const syncFavorites = () => {
      setFavorites(loadFavorites());
    };

    window.addEventListener("favorites-updated", syncFavorites);
    window.addEventListener("storage", syncFavorites);

    return () => {
      window.removeEventListener("favorites-updated", syncFavorites);
      window.removeEventListener("storage", syncFavorites);
    };
  }, []);

  if (!recipe) {
    return (
      <section>
        <h2>Recipe Not Found</h2>
        <p>The recipe you requested does not exist.</p>
        <button className="btn btn-secondary" onClick={() => navigate("/recipes")}>
          Back to Recipes
        </button>
      </section>
    );
  }

  const recipeTitle = recipe.title || recipe.name;
  const isFavorite = favorites.some((favorite) => favorite.id === recipe.id);

  const toggleFavorite = () => {
    let updated;

    if (isFavorite) {
      updated = favorites.filter((favorite) => favorite.id !== recipe.id);
    } else {
      updated = [
        ...favorites,
        { id: recipe.id, favoritedAt: new Date().toISOString() },
      ];
    }

    setFavorites(updated);
    saveFavorites(updated);
  };

  return (
    <article className="card shadow-sm">
      <div className="position-relative">
        {recipe.image && (
          <img
            src={recipe.image}
            alt={recipeTitle}
            className="card-img-top"
            style={{ maxHeight: "420px", objectFit: "cover" }}
          />
        )}

        <button
          type="button"
          className={`btn btn-sm position-absolute top-0 end-0 m-2 ${
            isFavorite ? "btn-warning" : "btn-outline-light"
          }`}
          onClick={toggleFavorite}
          aria-label="Toggle Favorite"
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <div className="card-body">
        <h1 className="card-title mb-3">{recipeTitle}</h1>
        <p>
          <strong>Date Added:</strong> {recipe.dateAdded || "Not available"}
        </p>

        <h3 className="mt-4">Ingredients</h3>
        <ul>
          {(recipe.ingredients || []).map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h3 className="mt-4">Preparation Instructions</h3>
        <p>{recipe.instructions}</p>

        <div className="mt-4 d-flex gap-2">
          <button
            className="btn btn-secondary"
            onClick={() => navigate(`/recipes${location.search}`)}
          >
            Back to Recipes
          </button>

          <Link to="/" className="btn btn-outline-primary">
            Home
          </Link>
        </div>
      </div>
    </article>
  );
};

export default RecipeDetail;


