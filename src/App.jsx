import { useState, useEffect } from "react";
import { useAuth } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import api from "./api/api";
import DashboardTab from "./components/tabs/DashboardTab";
import ComplaintsTab from "./components/tabs/ComplaintsTab";
import AnalyticsTab from "./components/tabs/AnalyticsTab";
import DepartmentsTab from "./components/tabs/DepartmentsTab";
import SettingsTab from "./components/tabs/SettingsTab";
import TopBar from "./components/layout/TopBar";
import Sidebar from "./components/layout/Sidebar";
import ComplaintDetailModal from "./components/modals/ComplaintDetailModal";
import NewComplaintModal from "./components/modals/NewComplaintModal";

export default function App() {
  const { user, loading } = useAuth();

  const [activeTab,          setActiveTab]          = useState("dashboard");
  const [filterStatus,       setFilterStatus]       = useState("All");
  const [searchQ,            setSearchQ]            = useState("");
  const [notifOpen,          setNotifOpen]          = useState(false);
  const [sidebarOpen,        setSidebarOpen]        = useState(true);
  const [selectedComplaint,  setSelectedComplaint]  = useState(null);
  const [showForm,           setShowForm]           = useState(false);
  const [formData,           setFormData]           = useState({ title: "", category: "Infrastructure", description: "", priority: "Medium" });

  // ── Live data from backend ───────────────────────────────────────────────
  const [complaints,    setComplaints]    = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [dataLoading,   setDataLoading]   = useState(false);

  useEffect(() => {
    if (!user) return;
    setDataLoading(true);

    Promise.all([
      api.get("/complaints"),
      api.get("/notifications"),
    ]).then(([cData, nData]) => {
      // Normalize field names to match what the UI components expect
      const mapped = (cData.complaints || []).map((c) => ({
        ...c,
        id:       c.complaintId,
        dept:     c.department,
        reporter: c.reporter?.name || "Unknown",
        date:     c.createdAt?.slice(0, 10),
      }));
      setComplaints(mapped);

      const nMapped = (nData.notifications || []).map((n) => ({
        id:   n._id,
        msg:  n.message,
        time: timeAgo(n.createdAt),
        type: n.type,
      }));
      setNotifications(nMapped);
    }).catch(console.error)
      .finally(() => setDataLoading(false));
  }, [user]);

  const refreshComplaints = () => {
    api.get("/complaints").then((cData) => {
      const mapped = (cData.complaints || []).map((c) => ({
        ...c,
        id:       c.complaintId,
        dept:     c.department,
        reporter: c.reporter?.name || "Unknown",
        date:     c.createdAt?.slice(0, 10),
      }));
      setComplaints(mapped);
    }).catch(console.error);
  };

  // ── Filter ───────────────────────────────────────────────────────────────
  const filtered = complaints.filter(
    (c) =>
      (filterStatus === "All" || c.status === filterStatus) &&
      (searchQ === "" ||
        c.title?.toLowerCase().includes(searchQ.toLowerCase()) ||
        c.id?.toLowerCase().includes(searchQ.toLowerCase()))
  );

  // ── Loading / Auth guard ─────────────────────────────────────────────────
  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace" }}>
        Loading...
      </div>
    );
  }

  if (!user) return <LoginPage />;

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff", fontFamily: "'Space Mono', monospace", display: "flex", flexDirection: "column" }}>
      <TopBar
        notifOpen={notifOpen}
        setNotifOpen={setNotifOpen}
        setSidebarOpen={setSidebarOpen}
        notifications={notifications}
        user={user}
      />

      <div style={{ display: "flex", flex: 1 }}>
        {sidebarOpen && <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />}

        <div style={{ flex: 1, overflow: "auto", padding: "28px 32px" }}>
          {dataLoading && (
            <div style={{ color: "#555", fontSize: "12px", marginBottom: "16px" }}>
              ⏳ Loading data from server...
            </div>
          )}

          {activeTab === "dashboard" && (
            <DashboardTab
              complaints={complaints}
              setActiveTab={setActiveTab}
              setShowForm={setShowForm}
              setSelectedComplaint={setSelectedComplaint}
            />
          )}

          {activeTab === "complaints" && (
            <ComplaintsTab
              filtered={filtered}
              searchQ={searchQ}
              setSearchQ={setSearchQ}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
              setShowForm={setShowForm}
              setSelectedComplaint={setSelectedComplaint}
            />
          )}

          {activeTab === "analytics"   && <AnalyticsTab />}
          {activeTab === "departments" && <DepartmentsTab />}
          {activeTab === "settings"    && <SettingsTab />}
        </div>
      </div>

      {selectedComplaint && (
        <ComplaintDetailModal
          selectedComplaint={selectedComplaint}
          setSelectedComplaint={setSelectedComplaint}
          onStatusUpdated={refreshComplaints}
        />
      )}

      {showForm && (
        <NewComplaintModal
          showForm={showForm}
          setShowForm={setShowForm}
          formData={formData}
          setFormData={setFormData}
          onSubmitted={refreshComplaints}
        />
      )}
    </div>
  );
}

// Tiny helper – "2 hours ago" style timestamps
function timeAgo(dateStr) {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  return `${Math.floor(hrs / 24)} days ago`;
}
