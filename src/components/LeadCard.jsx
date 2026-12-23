import { useDraggable } from "@dnd-kit/core";
import {CSS} from "@dnd-kit/utilities";
import { canDrag,daysInStage,followUpLabel } from "../utils/pipelineRules";

function LeadCard({ lead }){
   const draggable=canDrag(lead)

   const {attributes, listeners,setNodeRef,transform,isDragging}= useDraggable({id:lead.id, disabled:!draggable})
   
   const style ={transform: CSS.Translate.toString(transform), opacity: isDragging ? 0.5 : 1, cursor:draggable ? "grab" : "not-allowed"}
   const days = daysInStage(lead);
   const followUp= followUpLabel(lead);
    return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`lead-card ${!draggable ? "closed-card" : ""}`}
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