// Author: Harnish Prajapati, Krish Patel
// Purpose: Load recipes from JSON and display them with search, sort, pagination, and auto-refresh

import { useState, useEffect, useRef } from "react";
import RecipeCard from "./RecipeCard";
import Pagination from "./Pagination";
import SortDropdown from "./SortDropdown";

const RecipeList = () => {
  const [recipes, setRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState(""); // no sort selected by default
  const [currentPage, setCurrentPage] = useState(1);
  const [lastUpdated, setLastUpdated] = useState(null);
  const recipesPerPage = 4;

  const isMounted = useRef(true);

  // Load recipes
  const loadRecipes = async () => {
    try {
      const res = await fetch("/src/data/recipes.json");
      if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
      const data = await res.json();
      if (!isMounted.current) return;

      // Shuffle data for visible refresh effect
      const shuffled = [...data].sort(() => Math.random() - 0.5);

      setRecipes(shuffled);
      setLastUpdated(new Date());
    } catch (err) {
      console.error("Error loading recipes:", err);
    }
  };

  // Initial load
  useEffect(() => {
    isMounted.current = true;
    loadRecipes();
    return () => {
      isMounted.current = false;
    };
  }, []);

  // Auto-refresh every 3 seconds
  useEffect(() => {
    const intervalId = setInterval(loadRecipes, 3000);
    return () => clearInterval(intervalId);
  }, []);

  // Apply search and sort
  const filteredRecipes = recipes
    .filter((r) => r.name.toLowerCase().includes(searchQuery.toLowerCase()));

  if (sortOrder === "asc") {
    filteredRecipes.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOrder === "desc") {
    filteredRecipes.sort((a, b) => b.name.localeCompare(a.name));
  }

  // Pagination
  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);
  const indexOfLast = currentPage * recipesPerPage;
  const indexOfFirst = indexOfLast - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(indexOfFirst, indexOfLast);

  // Ensure current page is valid
  useEffect(() => {
    if (totalPages === 0) return;
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages, currentPage]);

  return (
    <div>
      <h2>Recipes</h2>
      <p className="text-muted">
        {lastUpdated
          ? `Last updated: ${lastUpdated.toLocaleTimeString()}`
          : `Last updated: (unknown)`}
      </p>

      {/* Search & sort */}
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
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1); // reset page on search
          }}
          style={{ padding: "8px", flex: "1 1 200px" }}
        />
        <SortDropdown
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          setCurrentPage={setCurrentPage}
        />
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

      {/* Pagination */}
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