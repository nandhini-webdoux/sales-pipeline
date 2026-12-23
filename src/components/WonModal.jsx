import { useState } from "react";
import { validateWon } from "../utils/pipelineRules";

function WonModal({ onConfirm, onCancel }) {
  const [dealValue, setDealValue] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateWon(dealValue)) {
      setError("Please enter a valid deal value greater than 0.");
      return;
    }

    onConfirm(Number(dealValue));
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Mark Lead as Won</h2>

        <form onSubmit={handleSubmit}>
          <label>Deal Value (₹)</label>

          <input
            type="number"
            min="0.01"
            step="any"
            value={dealValue}
            onChange={(event) => {
              setDealValue(event.target.value);
              setError("");
            }}
            placeholder="Enter deal value"
            required
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Confirm Won</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </form>
      </div>
    </div>
  );
}

export default WonModal;