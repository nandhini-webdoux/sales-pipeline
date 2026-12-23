
import { useState } from "react";
import { owners } from "../data/owners";

function LeadForm({ stage, onAddLead, onCancel }) {
  const stages = [
    "New",
    "Contacted",
    "Qualified",
    "Proposal"
  ];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    organisation: "",
    service: "",
    followUp: "",
    priority: "Warm",
    owner: owners[0],
    stage: stage
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onAddLead({
      ...formData,
      followUp: formData.followUp || null
    });
  };

  return (
    <div className="lead-form">
      <h2>Add New Lead</h2>

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          pattern="[0-9]{10}"
          maxLength="10"
          required
        />

        <label>Organisation</label>
        <input
          type="text"
          name="organisation"
          value={formData.organisation}
          onChange={handleChange}
        />

        <label>Service</label>
        <input
          type="text"
          name="service"
          value={formData.service}
          onChange={handleChange}
        />

        <label>Stage</label>
        <select
          name="stage"
          value={formData.stage}
          onChange={handleChange}
        >
          {stages.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <label>Follow-up Date</label>
        <input
          type="date"
          name="followUp"
          value={formData.followUp}
          onChange={handleChange}
        />

        <label>Priority</label>
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="Hot">Hot</option>
          <option value="Warm">Warm</option>
          <option value="Cold">Cold</option>
        </select>

        <label>Owner</label>
        <select
          name="owner"
          value={formData.owner}
          onChange={handleChange}
        >
          {owners.map((owner) => (
            <option key={owner} value={owner}>
              {owner}
            </option>
          ))}
        </select>

        <div className="form-buttons">
          <button type="submit">Add Lead</button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default LeadForm;
