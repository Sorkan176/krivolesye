import {Navigate, useLocation} from "react-router-dom";
import useAuth from "../../context/useAuth.ts";
import Loading from "../Loading/Loading.tsx";
import React from "react";


type ProtectedRouteProps = {
  element:  React.JSX.Element;
  onlyUnAuth?: boolean
}

function ProtectedRoute({
    element,
    onlyUnAuth = false
  }: ProtectedRouteProps) {

  const location = useLocation();
  const { isAuthenticated, loadingAuth } = useAuth();

  if (loadingAuth) {
    return <Loading />
  }

  if (onlyUnAuth && isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (!onlyUnAuth && !isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  return element;
}

export default ProtectedRoute;