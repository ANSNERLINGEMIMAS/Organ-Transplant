
import { useState } from "react";
import {
  Activity,
  Brain,
  HeartPulse,
  LayoutDashboard,
  ShieldCheck,
  ChartNoAxesCombined,
  BookOpen,
  Settings,
  Bell,
  Search,
  FlaskConical,
  Menu,
  X,
  ChevronRight,
  CircleHelp,
} from "lucide-react";

import "./App.css";

import Overview from "./pages/Overview";
import MatchingDemo from "./pages/MatchingDemo";
import ExplainableAI from "./pages/ExplainableAI";
import FairnessAnalysis from "./pages/FairnessAnalysis";
import ModelEvaluation from "./pages/ModelEvaluation";
import Research from "./pages/Research";
import TransplantTrends from "./pages/TransplantTrends";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Transplant Trends", icon: Activity },
  { name: "Matching Demo", icon: HeartPulse },
  { name: "Explainable AI", icon: Brain },
  { name: "Fairness Analysis", icon: ShieldCheck },
  { name: "Model Evaluation", icon: ChartNoAxesCombined },
  { name: "Research", icon: BookOpen },
];

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sampleData, setSampleData] = useState(null);

  return (
    <div className="app-layout">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <HeartPulse size={25} />
          </div>

          <div>
            <h2>TransplantAI</h2>
            <p>Research Platform</p>
          </div>

          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.name);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>

                {activePage === item.name && (
                  <ChevronRight size={16} className="nav-arrow" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="research-card">
            <div className="research-card-icon">
              <FlaskConical size={20} />
            </div>

            <h4>Research workspace</h4>
            <p>
              Exploring explainable and fair AI for organ transplant
              research.
            </p>
          </div>

          <button className="nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="profile-avatar">T</div>
            <div>
              <h4>Researcher</h4>
              <p>Student workspace</p>
            </div>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div className="breadcrumb">
            <span>Workspace</span>
            <ChevronRight size={15} />
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-actions">
            <div className="search-box">
              <Search size={17} />
              <input placeholder="Search research..." />
              <span className="search-shortcut">⌘ K</span>
            </div>

            <button className="icon-button">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <button className="icon-button">
              <CircleHelp size={19} />
            </button>
          </div>
        </header>

        <div className="page-content">
          {activePage === "Overview" && <Overview />}

          {activePage === "Transplant Trends" && <TransplantTrends />}

          {activePage === "Matching Demo" && (
            <MatchingDemo onSubmitSample={setSampleData} />
          )}

          {activePage === "Explainable AI" && (
            <ExplainableAI sampleData={sampleData} />
          )}

          {activePage === "Fairness Analysis" && <FairnessAnalysis />}

          {activePage === "Model Evaluation" && <ModelEvaluation />}

          {activePage === "Research" && <Research />}
        </div>
      </main>
    </div>
  );
}

export default App;
