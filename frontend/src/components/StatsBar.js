import React, { useEffect } from "react";
import { useTasks } from "../context/TaskContext";

const StatsBar = () => {
  const { stats, fetchStats } = useTasks();

  useEffect(() => {
    fetchStats();
  }, []);

  const statItems = [
    { label: "Total",       value: stats.total,      color: "#a78bfa", icon: "📋" },
    { label: "To Do",       value: stats.todo,        color: "#60a5fa", icon: "📌" },
    { label: "In Progress", value: stats.inProgress,  color: "#fbbf24", icon: "⚡" },
    { label: "Completed",   value: stats.completed,   color: "#34d399", icon: "✅" }
  ];

  return (
    <div style={styles.container}>
      {}
      {statItems.map((item) => (
        <div key={item.label} style={styles.card}>
          <div style={styles.cardTop}>
            <span style={styles.icon}>{item.icon}</span>
            <span style={{ ...styles.value, color: item.color }}>{item.value}</span>
          </div>
          <span style={styles.label}>{item.label}</span>
          {}
          <div style={styles.barBg}>
            <div style={{
              ...styles.barFill,
              width: stats.total > 0 ? `${(item.value / stats.total) * 100}%` : "0%",
              background: item.color
            }} />
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "14px", marginBottom: "8px"
  },
  card: {
    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "14px", padding: "16px", display: "flex", flexDirection: "column", gap: "6px"
  },
  cardTop: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  icon: { fontSize: "22px" },
  value: { fontSize: "28px", fontWeight: "700" },
  label: { color: "#9ca3af", fontSize: "13px" },
  barBg: { height: "4px", background: "rgba(255,255,255,0.07)", borderRadius: "4px", marginTop: "4px" },
  barFill: { height: "100%", borderRadius: "4px", transition: "width 0.5s ease" }
};

export default StatsBar;
