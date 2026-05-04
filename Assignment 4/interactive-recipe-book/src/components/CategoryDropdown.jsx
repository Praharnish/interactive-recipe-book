// Author: Harnish Prajapati, Krish Patel


const CategoryDropdown = ({ categories, value, onChange }) => {
  return (
    <div>
      <label htmlFor="recipe-category" className="form-label">
        Menu Category
      </label>

      <select
        id="recipe-category"
        className="form-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryDropdown;


