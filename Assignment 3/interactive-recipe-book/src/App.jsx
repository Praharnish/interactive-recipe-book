import { Routes, Route } from "react-router-dom";
import NavigationBar from "./components/NavigationBar";
import HomeView from "./views/HomeView";
import RecipesView from "./views/RecipesView";
import RecipeDetailView from "./views/RecipeDetailView";
import AboutView from "./views/AboutView";
import NotFoundView from "./views/NotFoundView";

const App = () => {
  return (
    <>
      <NavigationBar />

      <main className="container mt-4">
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/recipes" element={<RecipesView />} />
          <Route path="/recipes/:id" element={<RecipeDetailView />} />
          <Route path="/about" element={<AboutView />} />
          <Route path="*" element={<NotFoundView />} />
        </Routes>
      </main>
    </>
  );
};

export default App;