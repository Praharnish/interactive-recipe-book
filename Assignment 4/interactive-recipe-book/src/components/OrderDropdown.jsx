// Author: Harnish Prajapati, Krish Patel

const OrderDropdown = ({ value, onChange }) => {
  return (
    <div>
      <label htmlFor="recipe-order" className="form-label">
        Sort Recipes
      </label>

      <select
        id="recipe-order"
        className="form-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">No Ordering</option>
        <option value="asc">Title A-Z</option>
        <option value="desc">Title Z-A</option>
      </select>
    </div>
  );
};

export default OrderDropdown;


