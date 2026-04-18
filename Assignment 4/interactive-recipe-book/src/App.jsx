import { Outlet } from "react-router-dom";
import NavigationBar from "./components/NavigationBar";

const App = () => {
  return (
    <>
      <NavigationBar />

      <main className="container mt-4">
        <Outlet />
      </main>
    </>
  );
};

export default App;