import React, { createContext, useContext, useReducer, useEffect } from "react";
import { loginUser, registerUser, getFromLocalStorage, saveToLocalStorage, removeFromLocalStorage } from "../utils/api";

const AuthContext = createContext(null);

const initialState = {
  user: getFromLocalStorage("user"),
  token: localStorage.getItem("token"),
  isAuthenticated: !!localStorage.getItem("token"),
  loading: false,
  error: null
};

const authReducer = (state, action) => {
  switch (action.type) {
    case "AUTH_START":
      return { ...state, loading: true, error: null };

    case "AUTH_SUCCESS":

      localStorage.setItem("token", action.payload.token);
      saveToLocalStorage("user", action.payload.user);
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        error: null
      };

    case "AUTH_FAIL":
      return { ...state, loading: false, error: action.payload, isAuthenticated: false };

    case "LOGOUT":

      localStorage.removeItem("token");
      removeFromLocalStorage("user");
      return { ...initialState, user: null, token: null, isAuthenticated: false };

    case "CLEAR_ERROR":
      return { ...state, error: null };

    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {

  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = async (credentials) => {
    dispatch({ type: "AUTH_START" });
    try {
      const data = await loginUser(credentials);
      dispatch({
        type: "AUTH_SUCCESS",
        payload: { user: data.data, token: data.data.token }
      });
      return { success: true };
    } catch (error) {
      dispatch({
        type: "AUTH_FAIL",
        payload: error.response?.data?.message || "Login failed"
      });
      return { success: false };
    }
  };

  const register = async (userData) => {
    dispatch({ type: "AUTH_START" });
    try {
      const data = await registerUser(userData);
      dispatch({
        type: "AUTH_SUCCESS",
        payload: { user: data.data, token: data.data.token }
      });
      return { success: true };
    } catch (error) {
      dispatch({
        type: "AUTH_FAIL",
        payload: error.response?.data?.message || "Registration failed"
      });
      return { success: false };
    }
  };

  const logout = () => {
    dispatch({ type: "LOGOUT" });
  };

  const clearError = () => dispatch({ type: "CLEAR_ERROR" });

  const value = {
    ...state,
    login,
    register,
    logout,
    clearError
  };

  return (

    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export default AuthContext;
