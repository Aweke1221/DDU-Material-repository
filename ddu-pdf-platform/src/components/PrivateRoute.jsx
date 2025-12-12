import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children, adminOnly = false, teacherOnly = false }) => {
  const { user, isAuthenticated, isAdmin, isTeacher } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  if (teacherOnly && !isTeacher) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;