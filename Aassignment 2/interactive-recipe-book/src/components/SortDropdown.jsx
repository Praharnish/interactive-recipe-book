import React from 'react';

const SortDropdown = ({ sortOrder, setSortOrder }) => {
  return (
    <select
      className="form-select mb-3"
      value={sortOrder}
      onChange={(e) => setSortOrder(e.target.value)}
    >
      <option value="asc">A → Z</option>
      <option value="desc">Z → A</option>
    </select>
  );
};

export default SortDropdown;