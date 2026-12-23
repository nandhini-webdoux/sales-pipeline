
import { useState } from "react";
import { validateLost } from "../utils/pipelineRules";

function LostModal({ onConfirm, onCancel }) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateLost(reason)) {
      setError("Lost reason must contain more than 10 characters.");
      return;
    }

    onConfirm(reason.trim());
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Mark Lead as Lost</h2>

        <form onSubmit={handleSubmit}>
          <label>Reason for Losing the Lead</label>

          <textarea
            value={reason}
            onChange={(event) => {
              setReason(event.target.value);
              setError("");
            }}
            placeholder="Enter the reason..."
            rows="4"
            required
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Confirm Lost</button>

          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default LostModal;
