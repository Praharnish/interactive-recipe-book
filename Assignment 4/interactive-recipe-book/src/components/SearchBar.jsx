// Author: Harnish Prajapati, Krish Patel


const SearchBar = ({ value, onChange }) => {
  return (
    <div className="flex-grow-1">
      <label htmlFor="recipe-search" className="form-label">
        Search Recipes
      </label>
      <input
        id="recipe-search"
        type="text"
        className="form-control"
        placeholder="Search by title or ingredient"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;

