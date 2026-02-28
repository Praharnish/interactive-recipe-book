// Author: Harnish Prajapati, Krish Patel
// Purpose: Main App page – only renders components

import RecipeList from "./components/RecipeList";
import RecipeForm from "./components/RecipeForm";

const App = () => {
  return (
    <div className="container mt-4">
      <h1>Recipe App</h1>
      <RecipeList />
      <RecipeForm />
    </div>
  );
};

export default App;