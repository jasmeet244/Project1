import React from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import TVShows from "./Components/TVShows";
import Movies from "./Components/Movies";
import NewPopular from "./Components/NewPopular";
import MyList from "./Components/MyList";
import Login from "./Components/Login";
import SignUp from "./Components/SignUp";
import Profile from "./Components/ProfilePage";  // <-- import Profile
import PrivateRoute from "./Components/PrivateRoute";
import { useAuth } from "./AuthContext";
import LandingPage from "./Components/LandingPage";  
import Footer from "./Components/Footer";

function AppContent() {
  const { user } = useAuth();
  const location = useLocation();

  // Hide Navbar & Footer on public landing and auth routes
  const hideNavAndFooterRoutes = ["/", "/login", "/signup"];
  const shouldHideNavAndFooter = hideNavAndFooterRoutes.includes(location.pathname);

  return (
    <>
      {/* Navbar: visible only if logged in and not on hidden routes */}
      {user && !shouldHideNavAndFooter && <Navbar />}

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Protected routes */}
        <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
        <Route path="/tvshows" element={<PrivateRoute><TVShows /></PrivateRoute>} />
        <Route path="/movies" element={<PrivateRoute><Movies /></PrivateRoute>} />
        <Route path="/new" element={<PrivateRoute><NewPopular /></PrivateRoute>} />
        <Route path="/mylist" element={<PrivateRoute><MyList /></PrivateRoute>} />
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />

        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to={user ? "/home" : "/"} />} />
      </Routes>

      {/* Footer: visible only if logged in and not on hidden routes */}
      {user && !shouldHideNavAndFooter && <Footer />}
    </>
  );
}

export default function App() {
  return <AppContent />;
}
