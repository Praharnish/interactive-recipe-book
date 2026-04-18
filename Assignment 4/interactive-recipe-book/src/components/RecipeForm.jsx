// Author: Harnish Prajapati, Krish Patel
// Purpose: To create the add recipe form.

import { useState, useEffect } from "react";
import { useRevalidator } from "react-router-dom";
import validator from "validator";
import { saveFormDraft, clearFormDraft, loadFormDraft } from "../utils/storage";

const RecipeForm = () => {
  const revalidator = useRevalidator();
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const draft = loadFormDraft();
    if (draft) {
      setEmail(draft.email || "");
      setTitle(draft.title || "");
      setIngredients(draft.ingredients || "");
      setInstructions(draft.instructions || "");
      setImage(draft.image || null);
    }
  }, []);

  useEffect(() => {
    saveFormDraft({
      email,
      title,
      ingredients,
      instructions,
      image,
    });
  }, [email, title, ingredients, instructions, image]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validator.isEmail(email)) {
      setMessage("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const recipeIngredients = ingredients
        .split(",")
        .map((item) => item.trim())
        .filter((item) => item !== "");

      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          title,
          ingredients: recipeIngredients,
          instructions,
          image,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit recipe");
      }

      await response.json();

      const newRecipe = {
        id: Date.now(),
        email,
        title,
        ingredients: recipeIngredients,
        instructions,
        image,
        dateAdded: new Date().toISOString().split("T")[0],
      };

      const storedRecipes = JSON.parse(localStorage.getItem("recipes")) || [];
      storedRecipes.push(newRecipe);
      localStorage.setItem("recipes", JSON.stringify(storedRecipes));
      revalidator.revalidate();

      clearFormDraft();

      setEmail("");
      setTitle("");
      setIngredients("");
      setInstructions("");
      setImage(null);

      setStatus("success");
      setMessage("Recipe submitted successfully!");

      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setStatus("error");
      setMessage(`Error: ${err.message}`);
    }
  };

  return (
    <section className="form-section">
      <h2>Add a New Recipe</h2>
      <p className="form-subtitle">
        Fill out the form below to submit your recipe.
      </p>

      {message && (
        <p
          className="form-message"
          role="alert"
          aria-live="polite"
        >
          {message}
        </p>
      )}

      <form className="recipe-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="title">Recipe Title</label>
          <input
            id="title"
            type="text"
            placeholder="Recipe name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="ingredients">Ingredients</label>
          <input
            id="ingredients"
            type="text"
            placeholder="Comma separated ingredients"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="instructions">Instructions</label>
          <textarea
            id="instructions"
            placeholder="Step-by-step instructions"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            rows={5}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="image">Recipe Image (optional)</label>
          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setImage(URL.createObjectURL(e.target.files[0]));
              }
            }}
          />

          {image && (
            <img
              src={image}
              alt="Recipe preview"
              style={{
                width: "100px",
                marginTop: "8px",
                borderRadius: "6px",
              }}
            />
          )}
        </div>

        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Loading..." : "Add Recipe"}
        </button>
      </form>
    </section>
  );
};

export default RecipeForm;