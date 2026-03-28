import RecipeList from "../components/RecipeList";
import RecipeForm from "../components/RecipeForm";

const RecipesView = () => {
  return (
    <>
      <h1 className="mb-4">Recipes</h1>
      <RecipeList />
      <hr className="my-5" />
      <RecipeForm />
    </>
  );
};

export default RecipesView;