
import { owners } from "../data/owners";

function OwnerFilter({ selectedOwner, onOwnerChange }) {
  return (
    <div className="owner-filter">
      <label htmlFor="owner">Filter by Owner: </label>

      <select
        id="owner"
        value={selectedOwner}
        onChange={(event) => onOwnerChange(event.target.value)}
      >
        <option value="All">All Owners</option>

        {owners.map((owner) => (
          <option key={owner} value={owner}>
            {owner}
          </option>
        ))}
      </select>
    </div>
  );
}

export default OwnerFilter;
