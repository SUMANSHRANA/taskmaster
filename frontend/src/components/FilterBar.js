import React from "react";
import { useTasks } from "../context/TaskContext";

const FilterBar = () => {
  const { filters, setFilters, fetchTasks } = useTasks();

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
  };

  const filterOptions = {
    status: [
      { value: "all", label: "All Status" },
      { value: "todo", label: "To Do" },
      { value: "in-progress", label: "In Progress" },
      { value: "completed", label: "Completed" }
    ],
    priority: [
      { value: "all", label: "All Priority" },
      { value: "low", label: "Low" },
      { value: "medium", label: "Medium" },
      { value: "high", label: "High" }
    ],
    sort: [
      { value: "newest", label: "Newest First" },
      { value: "oldest", label: "Oldest First" },
      { value: "priority", label: "By Priority" }
    ]
  };

  const isFiltered = filters.status !== "all" || filters.priority !== "all" || filters.search;

  return (
    <div style={styles.container}>
      <div style={styles.selects}>
        {}
        {Object.entries(filterOptions).map(([key, options]) => (
          <select
            key={key}
            value={filters[key]}
            onChange={(e) => handleFilterChange(key, e.target.value)}
            style={{
              ...styles.select,
              borderColor: filters[key] !== "all" ? "rgba(167,139,250,0.5)" : "rgba(255,255,255,0.1)"
            }}
          >
            {options.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        ))}
      </div>

      {}
      {isFiltered && (
        <button
          onClick={() => {
            setFilters({ status: "all", priority: "all", search: "", sort: "newest" });
            fetchTasks({});
          }}
          style={styles.clearBtn}
        >
          ✕ Clear Filters
        </button>
      )}
    </div>
  );
};

const styles = {
  container: {
    display: "flex", alignItems: "center", gap: "12px",
    marginBottom: "20px", flexWrap: "wrap"
  },
  selects: { display: "flex", gap: "10px", flexWrap: "wrap", flex: 1 },
  select: {
    background: "rgba(255,255,255,0.06)", border: "1px solid",
    borderRadius: "9px", padding: "9px 14px", color: "#d1d5db",
    fontSize: "13px", outline: "none", cursor: "pointer", minWidth: "130px"
  },
  clearBtn: {
    background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.3)",
    color: "#a78bfa", padding: "9px 16px", borderRadius: "9px",
    cursor: "pointer", fontSize: "13px", fontWeight: "500", whiteSpace: "nowrap"
  }
};

export default FilterBar;
