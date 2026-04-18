const SortDropdown = ({ value, onChange }) => {
  return (
    <div>
      <label htmlFor="recipe-sort" className="form-label">
        Sort Recipes
      </label>

      <select
        id="recipe-sort"
        className="form-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">-- Sort recipes --</option>
        <option value="asc">Title A-Z</option>
        <option value="desc">Title Z-A</option>
        <option value="favorites">Favorites</option> {/* ⭐ NEW */}
      </select>
    </div>
  );
};

export default SortDropdown;