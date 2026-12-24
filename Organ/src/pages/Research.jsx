
import {
  BookOpen,
  Target,
  FlaskConical,
  Database,
  AlertTriangle,
  ChartNoAxesCombined,
} from "lucide-react";

function Research() {
  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">RESEARCH OVERVIEW</p>
          <h1>Research</h1>
          <p className="page-description">
            Understanding explainable and fair AI for donor-recipient
            matching research.
          </p>
        </div>

        <div className="heading-icon">
          <BookOpen size={30} />
        </div>
      </div>

      <div className="research-hero-card">
        <div className="research-hero-icon">
          <FlaskConical size={28} />
        </div>

        <p className="eyebrow">RESEARCH TITLE</p>

        <h2>
          Beyond Compatibility: Towards Explainable and Fair AI for
          Organ Donor–Recipient Matching
        </h2>

        <p>
          This research explores explainability and fairness in AI
          research related to organ transplantation. An exploratory
          aggregate-data experiment is also conducted to study
          transplant recipient count prediction.
        </p>
      </div>

      <div className="research-content-grid">
        <div className="research-info-card">
          <div className="research-card-icon">
            <Target size={22} />
          </div>

          <h3>Research Objectives</h3>

          <ul>
            <li>Explore AI approaches relevant to organ transplantation.</li>
            <li>Study explainability methods such as SHAP.</li>
            <li>Investigate fairness evaluation across demographic groups.</li>
            <li>Identify limitations and responsible AI practices.</li>
          </ul>
        </div>

        <div className="research-info-card">
          <div className="research-card-icon">
            <FlaskConical size={22} />
          </div>

          <h3>Methodology</h3>

          <ul>
            <li>Review relevant research literature.</li>
            <li>Explore national aggregate transplant statistics.</li>
            <li>Train a Random Forest regression model.</li>
            <li>Evaluate predictions using regression metrics.</li>
          </ul>
        </div>

        <div className="research-info-card">
          <div className="research-card-icon">
            <Database size={22} />
          </div>

          <h3>Dataset</h3>

          <p>
            National aggregate organ donation and transplantation
            statistics from 2021–2026. The current prediction
            experiment uses organ-specific annual records from
            2021–2025.
          </p>

          <span className="research-status">
            Aggregate dataset
          </span>
        </div>

        <div className="research-info-card">
          <div className="research-card-icon">
            <BookOpen size={22} />
          </div>

          <h3>Expected Contribution</h3>

          <p>
            A research framework for examining explainability,
            fairness, and the limitations of AI applications
            in organ transplantation.
          </p>
        </div>
      </div>

      <div className="research-info-card">
        <div className="research-card-icon">
          <ChartNoAxesCombined size={22} />
        </div>

        <h3>Exploratory Model Results</h3>

        <p>
          Model: Random Forest Regressor
        </p>
        <p>
          Prediction target: Deceased donor organ transplant
          recipient counts
        </p>
        <p>Training period: 2021–2024</p>
        <p>Testing year: 2025</p>

        <div className="research-content-grid">
          <div>
            <h3>R² Score</h3>
            <p>0.9939</p>
          </div>
          <div>
            <h3>MAE</h3>
            <p>336.77</p>
          </div>
          <div>
            <h3>RMSE</h3>
            <p>572.08</p>
          </div>
          <div>
            <h3>MAPE</h3>
            <p>15.19%</p>
          </div>
        </div>

        <p>
          These are preliminary regression results from 24 training
          records and 6 testing records.
        </p>
      </div>

      <div className="research-limitations">
        <AlertTriangle size={22} />

        <div>
          <h3>Limitations and Responsible Use</h3>

          <p>
            The available dataset contains aggregate annual statistics,
            not individual donor-recipient records. Therefore, this
            experiment evaluates transplant count prediction only.
            It does not measure individual compatibility, matching
            accuracy, or clinical suitability. The small dataset
            limits generalization.
          </p>

          <p>
            SHAP-based individual prediction explanations and
            individual-level fairness validation have not yet
            been performed. This platform is an academic research
            prototype, not a clinical decision-making system.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Research;
