// Author: Harnish Prajapati, Krish Patel
// Purpose: Load recipes from JSON and display them with search and sort

import { useEffect, useState } from "react";
import RecipeCard from "./RecipeCard";

const RecipeList = () => {
  const [recipes, setRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("asc"); // "asc" for A→Z, "desc" for Z→A

  const [filteredRecipes, setFilteredRecipes] = useState([]);

  useEffect(() => {
    fetch("/src/data/recipes.json")
      .then((res) => res.json())
      .then((data) => setRecipes(data));
  }, []);

  // Apply search and sort whenever recipes, searchQuery, or sortOrder change
  useEffect(() => {
    let updated = [...recipes];

    // Search filter
    if (searchQuery) {
      updated = updated.filter((r) =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort alphabetically
    updated.sort((a, b) => {
      if (sortOrder === "asc") return a.name.localeCompare(b.name);
      else return b.name.localeCompare(a.name);
    });

    setFilteredRecipes(updated);
  }, [recipes, searchQuery, sortOrder]);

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
        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))
        ) : (
          <p>No recipes found.</p>
        )}
      </div>
    </div>
  );
};

export default RecipeList;