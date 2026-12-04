
import { AuthProvider } from "./features/auth/context/auth.context";
import { Route, Routes } from "react-router-dom";

import Register from "./features/auth/pages/register";
import Login from "./features/auth/pages/login";
import Home from "./features/landing/home";
import AppShell from "./components/AppShell";
import Dashboard from "./features/dashboard/pages/dashboard";
import Activity from "./features/activity/pages/activity";
import Assessment from "./features/assessment/pages/assessment";
import Quiz from "./features/quiz/pages/quiz";
import WeeklyAnalysis from "./features/weeklyAnalysis/pages/weeklyAnalysis";
import LearningPlan from "./features/learningPlan/pages/learningPlan";
import Profile from "./features/profile/pages/profile";
import ProtectedRoute from "./features/auth/components/ProtectedRoute";




const Workspace = ({ children }) => (
  <ProtectedRoute>
    <AppShell>{children}</AppShell>
  </ProtectedRoute>
);

const App = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/app" element={<Workspace><Dashboard /></Workspace>} />
        <Route path="/app/activity" element={<Workspace><Activity /></Workspace>} />
        <Route path="/app/assessment" element={<Workspace><Assessment /></Workspace>} />
        <Route path="/app/quiz/:id" element={<Workspace><Quiz /></Workspace>} />
        <Route path="/app/analysis" element={<Workspace><WeeklyAnalysis /></Workspace>} />
        <Route path="/app/plan" element={<Workspace><LearningPlan /></Workspace>} />
        <Route path="/app/profile" element={<Workspace><Profile /></Workspace>} />
      </Routes>
    </AuthProvider>
  );
};

export default App;