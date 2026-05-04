// Author: Harnish Prajapati, Krish Patel

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import RecipeCard from "./RecipeCard";
import SearchBar from "./SearchBar";
import SortDropdown from "./SortDropdown";
import OrderDropdown from "./OrderDropdown";
import CategoryDropdown from "./CategoryDropdown";
import Pagination from "./Pagination";
import { searchRecipes, sortRecipes } from "../utils/recipefilter";

const RECIPES_PER_PAGE = 6;

const RecipeList = ({ recipes, favorites, onToggleFavorite }) => {
  const allRecipes = useMemo(() => recipes || [], [recipes]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [randomizedRecipes, setRandomizedRecipes] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const search = searchParams.get("search") || "";
  const sort = searchParams.get("sort") || "";
  const order = searchParams.get("order") || "";
  const category = searchParams.get("category") || "";
  const page = parseInt(searchParams.get("page") || "1", 10);

  const categories = useMemo(() => {
    return [...new Set(
      allRecipes
        .map((recipe) => recipe.category)
        .filter((item) => Boolean(item))
    )].sort((a, b) => a.localeCompare(b));
  }, [allRecipes]);

  useEffect(() => {
    const shuffleRecipes = (recipes) => {
      const shuffled = [...recipes];

      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }

      return shuffled;
    };

    const refreshRecipes = () => {
      if (sort === "") {
        setRandomizedRecipes(shuffleRecipes(allRecipes));
      } else {
        setRandomizedRecipes(allRecipes);
      }

      setLastUpdated(new Date());
    };

    refreshRecipes();

    const interval = setInterval(() => {
      refreshRecipes();
    }, 5 * 1000);

    return () => clearInterval(interval);
  }, [allRecipes, sort]);

  const baseRecipes = !sort ? randomizedRecipes : allRecipes;

  // AI-assist note: query-param filter ordering approach was AI-assisted,
  // then integrated and validated against project behavior.
  const filteredRecipes = useMemo(() => {
    let results = searchRecipes(baseRecipes, search);

    if (category) {
      results = results.filter((recipe) => recipe.category === category);
    }

    if (sort === "favorites") {
      const favoritesMap = new Map(
        favorites.map((favorite) => [String(favorite.id), favorite.favoritedAt])
      );

      results = results.filter((recipe) => favoritesMap.has(String(recipe.id)));

      if (order === "asc" || order === "desc") {
        results = sortRecipes(results, order);
      } else {
        results = [...results].sort((a, b) => {
          const favoritedAtA = favoritesMap.get(String(a.id)) || "";
          const favoritedAtB = favoritesMap.get(String(b.id)) || "";

          return favoritedAtA.localeCompare(favoritedAtB);
        });
      }

      return results;
    }

    if (order === "asc" || order === "desc") {
      results = sortRecipes(results, order);
    }

    return results;
  }, [baseRecipes, search, category, sort, order, favorites]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRecipes.length / RECIPES_PER_PAGE)
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedRecipes = filteredRecipes.slice(
    (currentPage - 1) * RECIPES_PER_PAGE,
    currentPage * RECIPES_PER_PAGE
  );

  const updateParams = (newValues) => {
    const params = new URLSearchParams(searchParams);

    Object.entries(newValues).forEach(([key, value]) => {
      if (!value || value === "1") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    setSearchParams(params);
  };

  return (
    <section className="recipe-list-section">
      <p className="text-muted mb-3">
        Last updated: {lastUpdated.toLocaleTimeString()}
      </p>

      <div className="filters-panel d-flex flex-column flex-md-row gap-3 mb-4">
        <SearchBar
          value={search}
          onChange={(value) => updateParams({ search: value, page: "1" })}
        />

        <SortDropdown
          value={sort}
          onChange={(value) => updateParams({ sort: value, page: "1" })}
        />

        <CategoryDropdown
          categories={categories}
          value={category}
          onChange={(value) => updateParams({ category: value, page: "1" })}
        />

        <OrderDropdown
          value={order}
          onChange={(value) => updateParams({ order: value, page: "1" })}
        />
      </div>

      {paginatedRecipes.length === 0 ? (
        <p className="empty-state-message">
          {sort === "favorites" ? "No favorite recipes found." : "No recipes found."}
        </p>
      ) : (
        <>
          <div className="row g-4">
            {paginatedRecipes.map((recipe) => (
              <div className="col-md-6 col-lg-4" key={recipe.id}>
                <RecipeCard
                  recipe={recipe}
                  isFavorite={favorites.some(
                    (favorite) => String(favorite.id) === String(recipe.id)
                  )}
                  onToggleFavorite={onToggleFavorite}
                />
              </div>
            ))}
          </div>

          <div className="mt-4">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(newPage) =>
                updateParams({ page: String(newPage) })
              }
            />
          </div>
        </>
      )}
    </section>
  );
};

export default RecipeList;
