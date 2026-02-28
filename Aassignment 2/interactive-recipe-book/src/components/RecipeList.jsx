// Author: Harnish Prajapati, Krish Patel
// Purpose: Load recipes from JSON and display them with search, sort, and pagination

import { useEffect, useState } from "react";
import RecipeCard from "./RecipeCard";
import Pagination from "./Pagination";

const RecipeList = () => {
  const [recipes, setRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const recipesPerPage = 4;

  const [filteredRecipes, setFilteredRecipes] = useState([]);

  useEffect(() => {
    fetch("/src/data/recipes.json")
      .then((res) => res.json())
      .then((data) => setRecipes(data));
  }, []);

  // Apply search and sort
  useEffect(() => {
    let updated = [...recipes];

    if (searchQuery) {
      updated = updated.filter((r) =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    updated.sort((a, b) =>
      sortOrder === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );

    setFilteredRecipes(updated);
    setCurrentPage(1); // Reset to first page on search/sort change
  }, [recipes, searchQuery, sortOrder]);

  // Pagination slicing
  const indexOfLastRecipe = currentPage * recipesPerPage;
  const indexOfFirstRecipe = indexOfLastRecipe - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(indexOfFirstRecipe, indexOfLastRecipe);

  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

  return (
    <div>
      {/* Search & sort controls */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "16px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Search recipes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ padding: "8px", flex: "1 1 200px" }}
        />
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          style={{ padding: "8px" }}
        >
          <option value="asc">Sort A → Z</option>
          <option value="desc">Sort Z → A</option>
        </select>
      </div>

      {/* Recipe cards */}
      <div
        className="recipe-list"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "16px",
        }}
      >
        {currentRecipes.length > 0 ? (
          currentRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))
        ) : (
          <p>No recipes found.</p>
        )}
      </div>

      {/* Pagination component */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(page)}
        />
      )}
    </div>
  );
};

export default RecipeList;