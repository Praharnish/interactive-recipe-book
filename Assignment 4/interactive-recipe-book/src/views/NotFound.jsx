// Author: Harnish Prajapati, Krish Patel



import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="text-center py-5">
      <h1>404 - Page Not Found</h1>
      <p>The page you requested could not be found.</p>
      <Link to="/" className="btn btn-primary">
        Return Home
      </Link>
    </section>
  );
};

export default NotFound;


