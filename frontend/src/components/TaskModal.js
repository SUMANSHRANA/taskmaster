import React, { useState, useEffect } from "react";
import { useTasks } from "../context/TaskContext";

const TaskModal = ({ task, onClose }) => {
  const { createTask, updateTask } = useTasks();
  const isEditing = !!task;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "todo",
    priority: "medium",
    dueDate: "",
    tags: ""
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "todo",
        priority: task.priority || "medium",
        dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
        tags: task.tags ? task.tags.join(", ") : ""
      });
    }
  }, [task]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    else if (formData.title.length < 3) newErrors.title = "Title must be at least 3 characters";
    if (formData.description.length > 500) newErrors.description = "Max 500 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setServerError("");

    const tagsArray = formData.tags
      ? formData.tags.split(",").map(t => t.trim()).filter(Boolean)
      : [];

    const taskData = { ...formData, tags: tagsArray };
    if (!taskData.dueDate) delete taskData.dueDate;

    const result = isEditing
      ? await updateTask(task._id, taskData)
      : await createTask(taskData);

    setLoading(false);

    if (result.success) {
      onClose();
    } else {
      setServerError(result.message || "Something went wrong");
    }
  };

  const handleOverlayClick = (e) => {

    if (e.target === e.currentTarget) onClose();
  };

  return (

    <div style={styles.overlay} onClick={handleOverlayClick}>
      <div style={styles.modal}>
        {}
        <div style={styles.modalHeader}>
          <h2 style={styles.modalTitle}>
            {isEditing ? "✏️ Edit Task" : "✨ New Task"}
          </h2>
          <button onClick={onClose} style={styles.closeBtn}>✕</button>
        </div>

        {serverError && (
          <div style={styles.errorBanner}>⚠️ {serverError}</div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          {}
          <div style={styles.field}>
            <label style={styles.label}>Title *</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="What needs to be done?"
              style={{ ...styles.input, ...(errors.title ? styles.inputError : {}) }}
            />
            {errors.title && <span style={styles.errorText}>{errors.title}</span>}
          </div>

          {}
          <div style={styles.field}>
            <label style={styles.label}>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add more details..."
              rows={3}
              style={{ ...styles.input, ...styles.textarea, ...(errors.description ? styles.inputError : {}) }}
            />
            <div style={styles.charCount}>
              {formData.description.length}/500
            </div>
          </div>

          {}
          <div style={styles.row}>
            <div style={{ ...styles.field, flex: 1 }}>
              <label style={styles.label}>Status</label>
              <select name="status" value={formData.status} onChange={handleChange} style={styles.select}>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div style={{ ...styles.field, flex: 1 }}>
              <label style={styles.label}>Priority</label>
              <select name="priority" value={formData.priority} onChange={handleChange} style={styles.select}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          {}
          <div style={styles.field}>
            <label style={styles.label}>Due Date</label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          {}
          <div style={styles.field}>
            <label style={styles.label}>Tags <span style={styles.hint}>(comma separated)</span></label>
            <input
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="e.g. react, frontend, urgent"
              style={styles.input}
            />
          </div>

          {}
          <div style={styles.actions}>
            <button type="button" onClick={onClose} style={styles.cancelBtn}>
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              style={{ ...styles.submitBtn, opacity: loading ? 0.7 : 1 }}
            >
              {loading ? "Saving..." : isEditing ? "Update Task" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)",
    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px"
  },
  modal: {
    background: "#1a1a2e", border: "1px solid rgba(167,139,250,0.25)",
    borderRadius: "18px", width: "100%", maxWidth: "520px",
    maxHeight: "90vh", overflowY: "auto", padding: "28px"
  },
  modalHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" },
  modalTitle: { fontSize: "20px", fontWeight: "700", color: "#fff", margin: 0 },
  closeBtn: {
    background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
    color: "#9ca3af", width: "32px", height: "32px", borderRadius: "8px", cursor: "pointer", fontSize: "16px"
  },
  errorBanner: {
    background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
    color: "#fca5a5", padding: "12px", borderRadius: "8px", marginBottom: "16px", fontSize: "14px"
  },
  form: { display: "flex", flexDirection: "column", gap: "18px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  row: { display: "flex", gap: "14px" },
  label: { color: "#d1d5db", fontSize: "13px", fontWeight: "500" },
  hint: { color: "#6b7280", fontWeight: "400" },
  input: {
    background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px", padding: "11px 14px", color: "#fff", fontSize: "14px",
    outline: "none", width: "100%", boxSizing: "border-box"
  },
  inputError: { borderColor: "rgba(239,68,68,0.5)" },
  textarea: { resize: "vertical", minHeight: "80px", fontFamily: "inherit" },
  charCount: { fontSize: "11px", color: "#6b7280", textAlign: "right" },
  select: {
    background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px", padding: "11px 14px", color: "#fff", fontSize: "14px",
    outline: "none", width: "100%", cursor: "pointer"
  },
  errorText: { color: "#fca5a5", fontSize: "12px" },
  actions: { display: "flex", gap: "12px", paddingTop: "8px" },
  cancelBtn: {
    flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
    color: "#d1d5db", borderRadius: "10px", padding: "12px", fontSize: "14px", cursor: "pointer"
  },
  submitBtn: {
    flex: 2, background: "linear-gradient(135deg, #7c3aed, #a78bfa)", color: "#fff",
    border: "none", borderRadius: "10px", padding: "12px", fontSize: "14px",
    fontWeight: "600", cursor: "pointer"
  }
};

export default TaskModal;
