import { useRouteLoaderData } from "react-router-dom";
import RecipeList from "../components/RecipeList";
import RecipeStats from "../components/RecipeStats";

const RecipeIndex = () => {
  const loaderData = useRouteLoaderData("root");
  const recipes = loaderData?.recipes || [];

  return (
    <>
      <h1 className="mb-4">Recipes</h1>
      <RecipeStats recipes={recipes} />
      <RecipeList />
    </>
  );
};

export default RecipeIndex;
