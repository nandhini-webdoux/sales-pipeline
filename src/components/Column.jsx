
import { useDroppable } from "@dnd-kit/core";
import LeadCard from "./LeadCard";

function Column({ stage, leads, onAddClick }) {
  const { setNodeRef, isOver } = useDroppable({
    id: stage
  });

  const isClosedStage =
    stage === "Won" || stage === "Lost";

  return (
    <div
      ref={setNodeRef}
      className={`column ${isOver ? "column-over" : ""}`}
    >
      <div className="column-header">
        <h2>{stage}</h2>

        <div className="column-actions">
          <span>{leads.length}</span>

          {!isClosedStage && (
            <button
              className="add-lead-btn"
              onClick={() => onAddClick(stage)}
              type="button"
              title={`Add lead to ${stage}`}
            >
              +
            </button>
          )}
        </div>
      </div>

      <div className="column-body">
        {leads.map((lead) => (
          <LeadCard
            key={lead.id}
            lead={lead}
          />
        ))}
      </div>
    </div>
  );
}

export default Column;
