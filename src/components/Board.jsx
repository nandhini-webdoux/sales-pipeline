
import { useState, useRef, useEffect } from "react";
import { DndContext, DragOverlay } from "@dnd-kit/core";

import Column from "./Column";
import LeadCard from "./LeadCard";
import WonModal from "./WonModal";
import LostModal from "./LostModal";
import LeadForm from "./LeadForm";
import {createPortal} from "react-dom";

function Board({ leads, setLeads }) {
  const [pendingLead, setPendingLead] = useState(null);
  const [addLeadStage, setAddLeadStage] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [activeLead, setActiveLead] = useState(null);

  const toastTimer = useRef(null);

  const stages = [
    "New",
    "Contacted",
    "Qualified",
    "Proposal",
    "Won",
    "Lost"
  ];

  // Display notification for 2 seconds
  const showToast = (message) => {
    setToastMessage(message);

    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }

    toastTimer.current = setTimeout(() => {
      setToastMessage("");
      toastTimer.current = null;
    }, 2000);
  };

  // Clear timer when Board component unmounts
  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        clearTimeout(toastTimer.current);
      }
    };
  }, []);

  // Update lead stage
  const updateLeadStage = (leadId, newStage, extraData = {}) => {
    setLeads((previousLeads) =>
      previousLeads.map((lead) =>
        lead.id === leadId
          ? {
              ...lead,
              ...extraData,
              stage: newStage,
              stageChangedAt: new Date().toISOString()
            }
          : lead
      )
    );

    showToast(`Lead moved to ${newStage} stage`);
  };

  // When dragging starts
  const handleDragStart = (event) => {
    const draggedLead = leads.find(
      (lead) => lead.id === event.active.id
    );

    setActiveLead(draggedLead || null);
  };

  // Handle drag and drop
  const handleDragEnd = (event) => {
    const { active, over } = event;

    // Remove floating card after dragging
    setActiveLead(null);

    if (!over) return;

    const draggedLead = leads.find(
      (lead) => lead.id === active.id
    );

    if (!draggedLead) return;

    const newStage = over.id;

    if (!stages.includes(newStage)) return;

    if (
      draggedLead.stage === "Won" ||
      draggedLead.stage === "Lost"
    ) {
      return;
    }

    if (draggedLead.stage === newStage) return;

    // Show confirmation popup for Won or Lost
    if (newStage === "Won" || newStage === "Lost") {
      setPendingLead({
        lead: draggedLead,
        newStage
      });

      return;
    }

    updateLeadStage(draggedLead.id, newStage);
  };

  // Handle cancelled drag
  const handleDragCancel = () => {
    setActiveLead(null);
  };

  // Confirm Won
  const handleWonConfirm = (dealValue) => {
    updateLeadStage(pendingLead.lead.id, "Won", {
      dealValue
    });

    setPendingLead(null);
  };

  // Confirm Lost
  const handleLostConfirm = (reason) => {
    updateLeadStage(pendingLead.lead.id, "Lost", {
      lostReason: reason
    });

    setPendingLead(null);
  };

  // Cancel Won/Lost popup
  const handleCancel = () => {
    setPendingLead(null);
  };

  // Open Add Lead form
  const handleAddClick = (stage) => {
    setAddLeadStage(stage);
  };

  // Add new lead
  const handleAddLead = (formData) => {
    const newLead = {
      ...formData,
      id: Date.now(),
      stageChangedAt: new Date().toISOString()
    };

    setLeads((previousLeads) => [
      ...previousLeads,
      newLead
    ]);

    setAddLeadStage(null);

    showToast(`New lead added to ${formData.stage} stage`);
  };

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast-message">
          ✓ {toastMessage}
        </div>
      )}

      {/* Kanban Board */}
      <DndContext
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <div className="board">
          {stages.map((stage) => {
            const stageLeads = leads.filter(
              (lead) => lead.stage === stage
            );

            return (
              <Column
                key={stage}
                stage={stage}
                leads={stageLeads}
                onAddClick={handleAddClick}
              />
            );
          })}
        </div>

        {/* Floating Drag Overlay */}
        {createPortal(
  <DragOverlay
    zIndex={10000}
    dropAnimation={null}
  >
    {activeLead ? (
      <LeadCard
        lead={activeLead}
        isOverlay={true}
      />
    ) : null}
  </DragOverlay>,
  document.body
)}
      </DndContext>

      {/* Won Popup */}
      {pendingLead?.newStage === "Won" && (
        <div className="modal-overlay">
          <WonModal
            onConfirm={handleWonConfirm}
            onCancel={handleCancel}
          />
        </div>
      )}

      {/* Lost Popup */}
      {pendingLead?.newStage === "Lost" && (
        <div className="modal-overlay">
          <LostModal
            onConfirm={handleLostConfirm}
            onCancel={handleCancel}
          />
        </div>
      )}

      {/* Add Lead Popup */}
      {addLeadStage && (
        <div className="modal-overlay">
          <div className="modal">
            <LeadForm
              stage={addLeadStage}
              onAddLead={handleAddLead}
              onCancel={() => setAddLeadStage(null)}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default Board;
