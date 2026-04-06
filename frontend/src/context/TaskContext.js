import React, { createContext, useContext, useReducer, useCallback, useMemo } from "react";
import * as api from "../utils/api";

const TaskContext = createContext(null);

const initialState = {
  tasks: [],
  stats: { total: 0, todo: 0, inProgress: 0, completed: 0 },
  loading: false,
  error: null,
  filters: {
    status: "all",
    priority: "all",
    search: "",
    sort: "newest"
  }
};

const taskReducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };

    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };

    case "SET_TASKS":
      return { ...state, tasks: action.payload, loading: false, error: null };

    case "SET_STATS":
      return { ...state, stats: action.payload };

    case "ADD_TASK":

      return { ...state, tasks: [action.payload, ...state.tasks] };

    case "UPDATE_TASK":

      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task._id === action.payload._id ? action.payload : task
        )
      };

    case "DELETE_TASK":

      return {
        ...state,
        tasks: state.tasks.filter((task) => task._id !== action.payload)
      };

    case "SET_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };

    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const fetchTasks = useCallback(async (filters = {}) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {

      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v && v !== "all")
      );
      const data = await api.getTasks(cleanFilters);
      dispatch({ type: "SET_TASKS", payload: data.data });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.response?.data?.message || "Failed to fetch tasks" });
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const data = await api.getTaskStats();
      dispatch({ type: "SET_STATS", payload: data.data });
    } catch (error) {
      console.error("Stats error:", error);
    }
  }, []);

  const createTask = useCallback(async (taskData) => {
    try {
      const data = await api.createTask(taskData);
      dispatch({ type: "ADD_TASK", payload: data.data });
      fetchStats();
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || "Failed to create task" };
    }
  }, [fetchStats]);

  const updateTask = useCallback(async (id, taskData) => {
    try {
      const data = await api.updateTask(id, taskData);
      dispatch({ type: "UPDATE_TASK", payload: data.data });
      fetchStats();
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || "Failed to update task" };
    }
  }, [fetchStats]);

  const deleteTask = useCallback(async (id) => {
    try {
      await api.deleteTask(id);
      dispatch({ type: "DELETE_TASK", payload: id });
      fetchStats();
      return { success: true };
    } catch (error) {
      return { success: false, message: "Failed to delete task" };
    }
  }, [fetchStats]);

  const setFilters = useCallback((newFilters) => {
    dispatch({ type: "SET_FILTERS", payload: newFilters });
  }, []);

  const filteredTasks = useMemo(() => {
    let result = [...state.tasks];

    if (state.filters.status !== "all") {
      result = result.filter(task => task.status === state.filters.status);
    }

    if (state.filters.priority !== "all") {
      result = result.filter(task => task.priority === state.filters.priority);
    }

    if (state.filters.search) {
      const searchLower = state.filters.search.toLowerCase();
      result = result.filter(task =>
        task.title.toLowerCase().includes(searchLower) ||
        task.description?.toLowerCase().includes(searchLower)
      );
    }

    return result;
  }, [state.tasks, state.filters]);

  const value = {
    ...state,
    filteredTasks,
    fetchTasks,
    fetchStats,
    createTask,
    updateTask,
    deleteTask,
    setFilters
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used within TaskProvider");
  return context;
};
