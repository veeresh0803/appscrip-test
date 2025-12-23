import "./Filters.css";

function Filters() {
  return (
    <aside className="filters">
      <h3>FILTERS</h3>

      <label>
        <input type="checkbox" /> Men
      </label>
      <label>
        <input type="checkbox" /> Women
      </label>
      <label>
        <input type="checkbox" /> Accessories
      </label>
      <label>
        <input type="checkbox" /> Electronics
      </label>
    </aside>
  );
}

export default Filters;
