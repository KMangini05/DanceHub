import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DanceProvider } from "./context/DanceContext";

import Header from "./components/Header";
import Navigation from "./components/Navigation";

import Dashboard from "./pages/Dashboard";
import Schedule from "./pages/Schedule";
import Choreography from "./pages/Choreography";
import RoutineDetails from "./pages/RoutineDetails";
import Team from "./pages/Team";
import CoachManagement from "./pages/CoachManagement";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <DanceProvider>
        <Header />
        <Navigation />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/choreography" element={<Choreography />} />
          <Route path="/choreography/:routineId" element={<RoutineDetails />} />
          <Route path="/team" element={<Team />} />
          <Route path="/coach/management" element={<CoachManagement />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </DanceProvider>
    </BrowserRouter>
  );
}

export default App;