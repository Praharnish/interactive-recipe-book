// Auther:   Harnish Prajapati, Krish Patel
// Purpose:  To create the add recipe form.

import { useState, useEffect } from "react";
import validator from "validator";
import { saveFormDraft, clearFormDraft, loadFormDraft } from "../utils/storage";

const RecipeForm = () => {
    const [email, setEmail] = useState("");
    const [title, setTitle] = useState("");
    const [ingredients, setIngredients] = useState("");
    const [instructions, setInstructions] = useState("");
    const [image, setImage] = useState(null);
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState("");

    return (
        <section className="form-section">
            <h2>Add a New Recipe</h2>
            <p className="form-subtitle">
                Fill out the form below to submit your recipe.
            </p>

            {/* Success message */}
            {message && <p className="form-message">{message}</p>}

            <form className="recipe-form" onSubmit={handleSubmit}>
                {/* adding the email title and filed */}
                <div className="form-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="example@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                {/* adding the recipe title and the name filed */}
                <div className="form-group">
                    <label>Recipe Title</label>
                    <input
                        type="text"
                        placeholder="Recipe name"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                {/* adding the ingredients title as well as the text filed */}
                <div className="form-group">
                    <label>Ingredients</label>
                    <input
                        type="text"
                        placeholder="Comma separated ingredients"
                        value={ingredients}
                        onChange={(e) => setIngredients(e.target.value)}
                        required
                    />
                </div>

                {/* adding the instruction title as well as the text filed */}
                <div className="form-group">
                    <label>Instructions</label>
                    <textarea
                        placeholder="Step-by-step instructions"
                        value={instructions}
                        onChange={(e) => setInstructions(e.target.value)}
                        rows={5}
                        required
                    />
                </div>

                {/* Refrance: CHAT GPT */}
                {/* adding the optional adding adding option */}
                <div className="form-group">
                    <label>Recipe Image (optional)</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                                setImage(
                                    URL.createObjectURL(e.target.files[0]),
                                );
                            }
                        }}
                    />

                    {/* Optional image preview */}
                    {image && (
                        <img
                            src={image}
                            alt="Preview"
                            style={{
                                width: "100px",
                                marginTop: "8px",
                                borderRadius: "6px",
                            }}
                        />
                    )}
                </div>

                {/* add recipe button */}
                <button type="submit">{ status == "loading" ? "Loading.." : "Add Recipe" }</button>
            </form>

        </section>
    );
};

export default RecipeForm;