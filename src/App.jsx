import { useEffect, useState } from "react";
import { getSavedLeads, saveLeads } from "./utils/storage";
import Board from "./components/Board";
import OwnerFilter from "./components/OwnerFilter";
import "./App.css";

function App() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOwner, setSelectedOwner] = useState(()=>{
     return localStorage.getItem("selectedOwner")|| "All"
  });

  useEffect(()=>{
    localStorage.setItem("selectedOwner",selectedOwner);
  },[selectedOwner]);

  useEffect(() => {
    const loadLeads = async () => {
      try {
        const savedLeads = getSavedLeads();

        if (savedLeads) {
          setLeads(savedLeads);
        } else {
          const response = await fetch("/sample-leads.json");

          if (!response.ok) {
            throw new Error("Failed to load sample leads");
          }

          const data = await response.json();
          setLeads(data);
          saveLeads(data);
        }
      } catch (error) {
        console.error("Error loading leads:", error);
      } finally {
        setLoading(false);
      }
    };

    loadLeads();
  }, []);

  useEffect(() => {
    if (!loading) {
      saveLeads(leads);
    }
  }, [leads, loading]);

  const handleReset = async () => {
    try {
      const response = await fetch("/sample-leads.json");

      if (!response.ok) {
        throw new Error("Failed to load sample leads");
      }

      const data = await response.json();

      setLeads(data);
      setSelectedOwner("All");
      localStorage.removeItem("selectedOwner");
      saveLeads(data);
    } catch (error) {
      console.error("Error resetting leads:", error);
    }
  };

  if (loading) {
    return <h2>Loading leads...</h2>;
  }

  // Filter leads based on selected owner
  const filteredLeads =
    selectedOwner === "All"
      ? leads
      : leads.filter((lead) => lead.owner === selectedOwner);

  return (
    <div className="dashboard-container">
      <h1 className="Heading">Mini Sales Pipeline Board</h1>
      <div className="toolbar">
      

      <p>Total Leads: {leads.length}</p>

      
        <OwnerFilter
          selectedOwner={selectedOwner}
          onOwnerChange={setSelectedOwner}
        />

        <button className="reset-btn" onClick={handleReset}>
          Reset
        </button>
      </div>

      <Board
        leads={
          selectedOwner === "All"
          ?leads
          :leads.filter(
            (lead)=>
              lead.owner?.trim().toLowerCase() ===
              selectedOwner.trim().toLowerCase()
          )
        }

        setLeads={setLeads}
      />
    </div>
  );
}

export default App;