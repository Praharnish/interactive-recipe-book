// Auther:   Harnish Prajapati, Krish Patel
// Purpose:  To create the app page and exicuting the 


// inserting the recipe list and the form to the application/
import RecipeList from "./components/RecipeList";
import RecipeForm from "./components/RecipeForm";

const App = () => {
  return (
    <div>
      {/* calling the list and the add recipe form */}
      <h1>Recipe App</h1>
      <RecipeList />
      <RecipeForm />
    </div>
  );
};

export default App;
