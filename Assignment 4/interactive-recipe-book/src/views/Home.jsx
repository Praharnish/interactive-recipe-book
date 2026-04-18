// Author: Harnish Prajapati, Krish Patel



import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <section className="home-hero text-center py-5">
      <h1 className="mb-3">Welcome to the Interactive Recipe Book</h1>
      <p className="lead mb-4">
        Explore our curated menu, save your favorites, and add your own house specials.
      </p>

      <button
        className="btn btn-primary btn-lg"
        onClick={() => navigate("/recipes")}
      >
        Explore Recipes
      </button>
    </section>
  );
};

export default Home;


