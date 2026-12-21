import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = ({ permissionLevel }) => {
  const userState = useSelector((state) => state.user);
  const user = userState?.user;
  const loading = userState?.loading ?? false;
  const authChecked = userState?.authChecked ?? false;
  if (loading || !authChecked) {
    return null;
  }
  const isAuthenticated =
    user?.level === permissionLevel || user?.level === "admin";

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
