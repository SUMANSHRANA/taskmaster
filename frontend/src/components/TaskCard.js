import React, { useState } from "react";
import { useTasks } from "../context/TaskContext";

const TaskCard = ({ task, onEdit }) => {
  const { deleteTask } = useTasks();
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const statusConfig = {
    "todo":        { label: "To Do",       color: "#60a5fa", bg: "rgba(96,165,250,0.1)" },
    "in-progress": { label: "In Progress", color: "#fbbf24", bg: "rgba(251,191,36,0.1)" },
    "completed":   { label: "Completed",   color: "#34d399", bg: "rgba(52,211,153,0.1)" }
  };

  const priorityConfig = {
    "low":    { label: "Low",    color: "#9ca3af", icon: "↓" },
    "medium": { label: "Medium", color: "#fbbf24", icon: "→" },
    "high":   { label: "High",   color: "#f87171", icon: "↑" }
  };

  const status = statusConfig[task.status] || statusConfig["todo"];
  const priority = priorityConfig[task.priority] || priorityConfig["medium"];

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);

      setTimeout(() => setConfirmDelete(false), 3000);
      return;
    }
    setDeleting(true);
    await deleteTask(task._id);
    setDeleting(false);
  };

  const handleStatusChange = async (updateTask) => {
    const statusCycle = { "todo": "in-progress", "in-progress": "completed", "completed": "todo" };
    await updateTask(task._id, { status: statusCycle[task.status] });
  };

  const { updateTask } = useTasks();

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    const now = new Date();
    const isOverdue = date < now && task.status !== "completed";
    return {
      text: date.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      isOverdue
    };
  };

  const dueDate = formatDate(task.dueDate);

  return (
    <div style={styles.card}>
      {}
      <div style={styles.cardHeader}>
        {}
        <span style={{ ...styles.badge, color: status.color, background: status.bg }}>
          {status.label}
        </span>
        {}
        <span style={{ ...styles.priorityBadge, color: priority.color }}>
          {priority.icon} {priority.label}
        </span>
      </div>

      {}
      <h3 style={{
        ...styles.title,

        textDecoration: task.status === "completed" ? "line-through" : "none",
        opacity: task.status === "completed" ? 0.6 : 1
      }}>
        {task.title}
      </h3>

      {}
      {task.description && (
        <p style={styles.description}>{task.description}</p>
      )}

      {}
      {task.tags && task.tags.length > 0 && (
        <div style={styles.tagsRow}>
          {}
          {task.tags.map((tag, index) => (
            <span key={index} style={styles.tag}>#{tag}</span>
          ))}
        </div>
      )}

      {}
      {dueDate && (
        <div style={{ ...styles.dueDate, color: dueDate.isOverdue ? "#f87171" : "#9ca3af" }}>
          📅 {dueDate.isOverdue ? "Overdue: " : "Due: "}{dueDate.text}
        </div>
      )}

      {}
      <div style={styles.cardFooter}>
        {}
        <button
          onClick={() => handleStatusChange(updateTask)}
          style={styles.statusBtn}
          title="Click to change status"
        >
          ⟳ Status
        </button>

        <div style={styles.actionBtns}>
          {}
          <button
            onClick={() => onEdit(task)}
            style={styles.editBtn}
          >
            ✏️
          </button>

          {}
          <button
            onClick={handleDelete}
            disabled={deleting}
            style={{
              ...styles.deleteBtn,
              background: confirmDelete ? "rgba(239,68,68,0.3)" : "rgba(239,68,68,0.1)",
              borderColor: confirmDelete ? "rgba(239,68,68,0.6)" : "rgba(239,68,68,0.2)"
            }}
          >
            {deleting ? "..." : confirmDelete ? "Sure?" : "🗑️"}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column",
    gap: "12px", transition: "border-color 0.2s, transform 0.2s",
    cursor: "default"
  },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  badge: { fontSize: "12px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px" },
  priorityBadge: { fontSize: "12px", fontWeight: "600" },
  title: { fontSize: "16px", fontWeight: "600", color: "#f3f4f6", margin: 0, lineHeight: "1.4" },
  description: { fontSize: "13px", color: "#9ca3af", margin: 0, lineHeight: "1.5",
    display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden"
  },
  tagsRow: { display: "flex", flexWrap: "wrap", gap: "6px" },
  tag: {
    fontSize: "11px", color: "#a78bfa", background: "rgba(167,139,250,0.1)",
    padding: "2px 8px", borderRadius: "12px", border: "1px solid rgba(167,139,250,0.2)"
  },
  dueDate: { fontSize: "12px" },
  cardFooter: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "4px" },
  statusBtn: {
    background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
    color: "#d1d5db", padding: "6px 12px", borderRadius: "8px", cursor: "pointer", fontSize: "12px"
  },
  actionBtns: { display: "flex", gap: "8px" },
  editBtn: {
    background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.2)",
    borderRadius: "8px", padding: "6px 10px", cursor: "pointer", fontSize: "14px"
  },
  deleteBtn: {
    border: "1px solid", borderRadius: "8px", padding: "6px 10px",
    cursor: "pointer", fontSize: "14px", transition: "all 0.2s"
  }
};

export default TaskCard;
