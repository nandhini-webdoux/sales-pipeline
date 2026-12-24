
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

import {
  canDrag,
  daysInStage,
  followUpLabel
} from "../utils/pipelineRules";

function LeadCard({ lead, isOverlay = false }) {
  const draggable = canDrag(lead);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging
  } = useDraggable({
    id: lead.id,
    disabled: !draggable || isOverlay
  });

  const style = {
    transform: isOverlay
      ? undefined
      : CSS.Translate.toString(transform),

    opacity: isOverlay ? 1 : isDragging ? 0.25 : 1,

    cursor: isOverlay
      ? "grabbing"
      : draggable
      ? "grab"
      : "not-allowed",

    touchAction: "none"
  };

  const days = daysInStage(lead);
  const followUp = followUpLabel(lead);

  return (
    <div
      ref={isOverlay ? undefined : setNodeRef}
      style={style}
      {...(isOverlay ? {} : listeners)}
      {...(isOverlay ? {} : attributes)}
      className={`lead-card ${!draggable ? "closed-card" : ""} ${
        isOverlay ? "drag-overlay-card" : ""
      }`}
    >
      <h3>{lead.name}</h3>

      <p className="lead-info">
        {lead.service} · {lead.organisation}
      </p>

      <span className={`priority ${lead.priority.toLowerCase()}`}>
        {lead.priority}
      </span>

      <p className={`follow-up ${followUp.overdue ? "overdue" : ""}`}>
        {followUp.label}
      </p>

      <div className="lead-footer">
        <span>{lead.owner}</span>

        <span>⏱ {days}d in stage</span>
      </div>
    </div>
  );
}

export default LeadCard;
