import React, { useState, useEffect, useRef, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../context/TaskContext";
import TaskModal from "../components/TaskModal";
import TaskCard from "../components/TaskCard";
import StatsBar from "../components/StatsBar";
import FilterBar from "../components/FilterBar";

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const { filteredTasks, fetchTasks, fetchStats, loading, error, filters, setFilters } = useTasks();

  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchInput, setSearchInput] = useState("");

  const searchTimerRef = useRef(null);

  useEffect(() => {
    fetchTasks(filters);
    fetchStats();
  }, []);

  useEffect(() => {
    fetchTasks(filters);
  }, [filters.status, filters.priority, filters.sort]);

  const handleSearchChange = useCallback((e) => {
    const value = e.target.value;
    setSearchInput(value);

    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);

    searchTimerRef.current = setTimeout(() => {
      setFilters({ search: value });
      fetchTasks({ ...filters, search: value });
    }, 400);
  }, [filters, setFilters, fetchTasks]);

  useEffect(() => {
    return () => {
      if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    };
  }, []);

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTask(null);
  };

  return (
    <div style={styles.container}>
      {}
      <nav style={styles.navbar}>
        <div style={styles.navLeft}>
          <span style={styles.navLogo}>⚡ TaskMaster</span>
        </div>
        <div style={styles.navRight}>
          <span style={styles.welcomeText}>👋 {user?.name}</span>
          <button onClick={logout} style={styles.logoutBtn}>Logout</button>
        </div>
      </nav>

      <div style={styles.main}>
        {}
        <StatsBar />

        {}
        <div style={styles.pageHeader}>
          <div>
            <h2 style={styles.pageTitle}>My Tasks</h2>
            <p style={styles.pageSubtitle}>
              {filteredTasks.length} task{filteredTasks.length !== 1 ? "s" : ""} found
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            style={styles.createBtn}
          >
            + New Task
          </button>
        </div>

        {}
        <div style={styles.searchWrapper}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            value={searchInput}
            onChange={handleSearchChange}
            placeholder="Search tasks by title or description..."
            style={styles.searchInput}
          />
          {searchInput && (
            <button
              onClick={() => { setSearchInput(""); setFilters({ search: "" }); fetchTasks({ ...filters, search: "" }); }}
              style={styles.clearBtn}
            >✕</button>
          )}
        </div>

        {}
        <FilterBar />

        {}
        {error && (
          <div style={styles.errorBox}>⚠️ {error}</div>
        )}

        {}
        {loading && (
          <div style={styles.loadingBox}>
            <div style={styles.spinner}></div>
            <span style={{ color: "#9ca3af" }}>Loading tasks...</span>
          </div>
        )}

        {}
        {!loading && filteredTasks.length === 0 && (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📋</div>
            <h3 style={styles.emptyTitle}>No tasks found</h3>
            <p style={styles.emptySubtitle}>
              {filters.search ? `No tasks match "${filters.search}"` : "Create your first task to get started!"}
            </p>
            <button onClick={() => setShowModal(true)} style={styles.emptyBtn}>
              + Create Task
            </button>
          </div>
        )}

        {}
        {!loading && filteredTasks.length > 0 && (
          <div style={styles.taskGrid}>
            {}
            {filteredTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEditTask}
              />
            ))}
          </div>
        )}
      </div>

      {}
      {}
      {showModal && (
        <TaskModal
          task={editingTask}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

const styles = {
  container: { minHeight: "100vh", background: "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)" },
  navbar: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "16px 24px", background: "rgba(255,255,255,0.03)",
    borderBottom: "1px solid rgba(167,139,250,0.15)", position: "sticky", top: 0, zIndex: 100,
    backdropFilter: "blur(10px)"
  },
  navLeft: {}, navRight: { display: "flex", alignItems: "center", gap: "16px" },
  navLogo: { fontSize: "22px", fontWeight: "700", color: "#a78bfa" },
  welcomeText: { color: "#d1d5db", fontSize: "14px" },
  logoutBtn: {
    background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)",
    color: "#fca5a5", padding: "8px 16px", borderRadius: "8px", cursor: "pointer", fontSize: "13px"
  },
  main: { maxWidth: "1100px", margin: "0 auto", padding: "24px 20px" },
  pageHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", margin: "24px 0 20px" },
  pageTitle: { fontSize: "26px", fontWeight: "700", color: "#fff", margin: "0 0 4px" },
  pageSubtitle: { color: "#9ca3af", fontSize: "14px", margin: 0 },
  createBtn: {
    background: "linear-gradient(135deg, #7c3aed, #a78bfa)", color: "#fff",
    border: "none", borderRadius: "10px", padding: "12px 22px",
    fontSize: "15px", fontWeight: "600", cursor: "pointer"
  },
  searchWrapper: {
    position: "relative", display: "flex", alignItems: "center", marginBottom: "16px"
  },
  searchIcon: { position: "absolute", left: "14px", fontSize: "16px" },
  searchInput: {
    width: "100%", padding: "13px 16px 13px 42px",
    background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px", color: "#fff", fontSize: "15px", outline: "none", boxSizing: "border-box"
  },
  clearBtn: {
    position: "absolute", right: "14px", background: "none", border: "none",
    color: "#9ca3af", cursor: "pointer", fontSize: "16px"
  },
  errorBox: {
    background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
    color: "#fca5a5", padding: "14px", borderRadius: "10px", marginBottom: "16px"
  },
  loadingBox: { display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", padding: "60px" },
  spinner: {
    width: "28px", height: "28px", border: "3px solid rgba(167,139,250,0.2)",
    borderTop: "3px solid #a78bfa", borderRadius: "50%", animation: "spin 0.8s linear infinite"
  },
  emptyState: { textAlign: "center", padding: "80px 20px" },
  emptyIcon: { fontSize: "56px", marginBottom: "16px" },
  emptyTitle: { fontSize: "22px", color: "#fff", margin: "0 0 8px" },
  emptySubtitle: { color: "#9ca3af", margin: "0 0 24px" },
  emptyBtn: {
    background: "linear-gradient(135deg, #7c3aed, #a78bfa)", color: "#fff",
    border: "none", borderRadius: "10px", padding: "12px 24px", fontSize: "15px", cursor: "pointer"
  },
  taskGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "16px" }
};

export default DashboardPage;
