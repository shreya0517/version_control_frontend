import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { AuthProvider } from "./authContext.jsx";
import ProjectRoutes from "./Routes.jsx";
import Navbar from "./components/Navbar.jsx";
import "./App.css";

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="app-shell">
          <Navbar />
          <main className="app-main" role="main">
            <ProjectRoutes />
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
