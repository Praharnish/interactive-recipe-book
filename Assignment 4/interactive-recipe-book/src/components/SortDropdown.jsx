// Author: Harnish Prajapati, Krish Patel


const SortDropdown = ({ value, onChange }) => {
  return (
    <div>
      <label htmlFor="recipe-sort" className="form-label">
        Menu Scope
      </label>

      <select
        id="recipe-sort"
        className="form-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">All Dishes</option>
        <option value="favorites">Favorites</option>
      </select>
    </div>
  );
};

export default SortDropdown;

