import React from "react";

const SortDropdown = ({ sortOrder, setSortOrder, setCurrentPage }) => {
  return (
    <select
      value={sortOrder}
      onChange={(e) => {
        setSortOrder(e.target.value);
        setCurrentPage(1); // reset to first page when sorting changes
      }}
      style={{ padding: "8px" }}
    >
      <option value="">-- Sort recipes --</option>
      <option value="asc">Sort A → Z</option>
      <option value="desc">Sort Z → A</option>
    </select>
  );
};

export default SortDropdown;