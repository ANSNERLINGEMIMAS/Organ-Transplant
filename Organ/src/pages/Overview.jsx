
import { useEffect, useState } from "react";

import {
  Activity,
  Brain,
  ShieldCheck,
  Database,
  FlaskConical,
  BookOpen,
  CheckCircle2,
  Clock,
  Microscope,
} from "lucide-react";

export default function Overview() {
  const [datasetInfo, setDatasetInfo] = useState(null);
  const [sheets, setSheets] = useState([]);
  const [selectedSheet, setSelectedSheet] = useState("Overview - National");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  
useEffect(() => {
  async function fetchSheets() {
    try {
      const response = await fetch("http://127.0.0.1:8000/sheets");
      const result = await response.json();

      setSheets(result.sheets || []);
    } catch (err) {
      setError("Unable to load Excel sheets");
      setLoading(false);
    }
  }

  fetchSheets();
}, []);

useEffect(() => {
  async function fetchDataset() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/sheet/${encodeURIComponent(selectedSheet)}`
      );

      const result = await response.json();

      if (result.error) {
        throw new Error(result.error);
      }

      setDatasetInfo(result);
    } catch (err) {
      setError(err.message);
      setDatasetInfo(null);
    } finally {
      setLoading(false);
    }
  }

  fetchDataset();
}, [selectedSheet]);


  const modules = [
   {
  icon: Brain,
  title: "Predictive Models",
  description: "Random Forest regression for aggregate transplant count prediction.",
  status: "Experiment Evaluated",
},
    {
      icon: Activity,
      title: "Explainable AI",
      description: "Study model explanations using SHAP.",
      status: "UI Completed",
    },
    {
      icon: ShieldCheck,
      title: "Fairness Analysis",
      description: "Investigate fairness across different groups.",
      status: "UI Completed",
    },
    {
      icon: Database,
      title: "Dataset Preparation",
      description: "Prepare an appropriate research dataset.",
      status: "Connected",
    },
  ];

  return (
    <div className="page-section">

      <div className="eyebrow">AI RESEARCH WORKSPACE</div>

      <h1>Research Overview</h1>

      <p className="page-description">
        An explainable and fair AI research framework
        for organ donor-recipient matching.
      </p>

      <div className="overview-welcome">
        <div>
          <span>TRANSPLANTAI RESEARCH PLATFORM</span>
          <h2>Welcome to your Research Dashboard</h2>
          <p>
            Explore machine learning, explainability,
            and fairness in donor-recipient matching research.
          </p>
        </div>
        <div className="welcome-icon">
          <Microscope size={38} />
        </div>
      </div>

      <div className="overview-stats-grid">

        <div className="overview-stat">
          <div className="overview-stat-icon teal">
            <BookOpen size={23} />
          </div>
          <p>Research Modules</p>
          <h2>6</h2>
          <span>Available in workspace</span>
        </div>

        <div className="overview-stat">
          <div className="overview-stat-icon purple">
            <Brain size={23} />
          </div>
          <p>Model Status</p>
          <h2>Evaluated</h2>
          <span>Random Forest aggregate prediction experiment</span>
        </div>

        <div className="overview-stat">
          <div className="overview-stat-icon blue">
            <Database size={23} />
          </div>
          <p>Dataset Status</p>

          <h2>
            {loading
              ? "Connecting..."
              : datasetInfo
              ? "Connected"
              : "Unavailable"}
          </h2>

          <span>
            {datasetInfo
              ? `${datasetInfo.total_records} records loaded`
              : error || "Checking dataset connection"}
          </span>
        </div>

        <div className="overview-stat">
          <div className="overview-stat-icon orange">
            <FlaskConical size={23} />
          </div>
          <p>Research Type</p>
          <h2>Academic</h2>
          <span>Research prototype</span>
        </div>

      </div>

      {/* REAL DATASET INFORMATION */}

      
      <div className="overview-section-heading">
  <div>
    <h2>Live Dataset Information</h2>
    <p>Information retrieved from the FastAPI backend</p>
  </div>
</div>

{/* ADD DROPDOWN HERE */}
<div className="dataset-selector">
  <label htmlFor="dataset-sheet">Select Excel Sheet:</label>

  <select
    id="dataset-sheet"
    value={selectedSheet}
    onChange={(e) => setSelectedSheet(e.target.value)}
  >
    {sheets.map((sheet, index) => (
      <option key={index} value={sheet}>
        {sheet}
      </option>
    ))}
  </select>
</div>

{/* EXISTING DATASET CARD */}
      <div className="overview-bottom-card">

        {loading && <p>Loading dataset information...</p>}

        {error && (
          <p>Dataset connection failed: {error}</p>
        )}

        {datasetInfo && (
          <>
            <h3>
              <Database size={19} />
              {datasetInfo.sheet_name}
            </h3>

            <p>
              Total Records: {datasetInfo.total_records}
            </p>

            <p>
              Total Columns: {datasetInfo.columns.length}
            </p>

            
<h3>Available Data Preview</h3>

<div className="dataset-table-wrapper">
  <table className="dataset-table">
    <thead>
      <tr>
        {datasetInfo.columns.map((column, index) => (
          <th key={index}>{column}</th>
        ))}
      </tr>
    </thead>

    <tbody>
      {datasetInfo.data.slice(0, 20).map((record, rowIndex) => (
        <tr key={rowIndex}>
          {datasetInfo.columns.map((column, colIndex) => (
            <td key={colIndex}>
              {String(record[column] ?? "—")}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
</div>

          </>
        )}

      </div>

      <div className="overview-section-heading">
        <div>
          <h2>Research Modules</h2>
          <p>Current development status of project components</p>
        </div>
      </div>

      <div className="overview-modules-grid">

        {modules.map((module, index) => {
          const Icon = module.icon;

          return (
            <div className="overview-module-card" key={index}>
              <div className="overview-module-icon">
                <Icon size={23} />
              </div>

              <h3>{module.title}</h3>

              <p>{module.description}</p>

              <span className="overview-module-status">
                {module.title === "Dataset Preparation" &&
                datasetInfo
                  ? "Data Connected"
                  : module.status}
              </span>
            </div>
          );
        })}

      </div>

      <div className="overview-bottom-grid">

        <div className="overview-bottom-card">
          <h3>
            <CheckCircle2 size={19} />
            Completed Development
          </h3>

          <p>Matching Demo interface</p>
          <p>Explainable AI interface</p>
          <p>Fairness Analysis interface</p>
          <p>Model Evaluation interface</p>
          <p>Research information page</p>
          <p>Excel dataset API connection</p>
        </div>

        <div className="overview-bottom-card">
          <h3>
            <Clock size={19} />
            Upcoming Activities
          </h3>

          <p>Review and validate model evaluation results</p>
<p>Explore suitable individual-level research datasets</p>
<p>Study SHAP explanation methods</p>
<p>Investigate fairness evaluation methods</p>
<p>Document research findings and limitations</p>
        </div>

      </div>

      <div className="overview-disclaimer">
        <ShieldCheck size={20} />
        <p>
          This platform is an academic research prototype.
          It does not perform real transplant decisions or
          provide clinical recommendations.
        </p>
      </div>

    </div>
  );
}
