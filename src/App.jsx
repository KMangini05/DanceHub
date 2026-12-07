import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DanceProvider } from "./context/DanceContext";
import { AuthProvider } from "./context/AuthContext";

import Header from "./components/Header";
import Navigation from "./components/Navigation";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Schedule from "./pages/Schedule";
import Choreography from "./pages/Choreography";
import RoutineDetails from "./pages/RoutineDetails";
import Team from "./pages/Team";
import CoachManagement from "./pages/CoachManagement";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <DanceProvider>
          <Header />
          <Navigation />

          <Routes>

            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Dashboard*/}
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* Protected Schedule */}
            <Route 
              path="/schedule" 
              element={
                <ProtectedRoute>
                  <Schedule />
                </ProtectedRoute>
              } 
            />

            {/* Protected Choreography Library */}
            <Route 
              path="/choreography" 
              element={
                <ProtectedRoute>
                  <Choreography />
                </ProtectedRoute>
              } 
            />
            
            {/* Protected Routine Details */}
            <Route 
              path="/choreography/:routineId" 
              element={
                <ProtectedRoute>
                  <RoutineDetails />
                </ProtectedRoute>
              } 
            />
            
            {/* Protected Team Directory */}
            <Route 
              path="/team" 
              element={
                <ProtectedRoute>
                  <Team />
                </ProtectedRoute>
              } 
            />
            
            {/* Coach-only Management */}
            <Route 
              path="/coach/management" 
              element={
                <ProtectedRoute requiredRole="coach">
                  <CoachManagement />
                </ProtectedRoute>
              } 
            />
            
            {/* Page Not Found */}
            <Route 
              path="*" 
              element={
                <ProtectedRoute>
                  <NotFound />
                </ProtectedRoute>
              } 
            />

          </Routes>

        </DanceProvider>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;