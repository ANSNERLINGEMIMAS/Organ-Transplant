
import {
  Brain,
  Info,
  Lightbulb,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
} from "lucide-react";



function ExplainableAI({ sampleData }) {
  return (
    <div className="research-page">
      <div className="research-heading">
        <div>
          <span className="eyebrow">MODEL INTERPRETABILITY</span>
          <h1>Explainable AI</h1>
          <p>
            Understand how model features may contribute to a prediction
            through interpretable AI techniques.
          </p>
        </div>

        <div className="heading-icon">
          <Brain size={28} />
        </div>
      </div>

            {sampleData && (
        <section className="research-card sample-explanation-card">
          <div className="research-card-heading">
            <div>
              <h2>Received Sample Details</h2>
              <p>Information transferred from Matching Demo</p>
            </div>
            <span className="small-tag">Fictional Data</span>
          </div>

          <div className="sample-details-grid">
            <div>
              <span>Donor ID</span>
              <h3>{sampleData.donorId || "Not provided"}</h3>
              <p>Sample blood group: {sampleData.donorGroup}</p>
            </div>

            <div>
              <span>Recipient ID</span>
              <h3>{sampleData.recipientId || "Not provided"}</h3>
              <p>Sample blood group: {sampleData.recipientGroup}</p>
            </div>
          </div>

          <div className="chart-footnote">
            <Info size={15} />
            <span>
              These details are displayed for demonstration only.
              No compatibility calculation or SHAP prediction has been performed.
            </span>
          </div>
        </section>
      )}

      <div className="explain-stats">
        <div className="explain-stat-card">
          <div className="explain-stat-icon teal">
            <Brain size={21} />
          </div>
          <div>
            <span>Explanation method</span>
            <h3>SHAP</h3>
            <small>Planned research method</small>
          </div>
        </div>

        <div className="explain-stat-card">
          <div className="explain-stat-icon purple">
            <Activity size={21} />
          </div>
          <div>
            <span>Model status</span>
<h3>Compatibility model pending</h3>
<small>Aggregate count model evaluated separately</small>
          </div>
        </div>

        <div className="explain-stat-card">
          <div className="explain-stat-icon blue">
            <ShieldCheck size={21} />
          </div>
          <div>
            <span>Explanation scope</span>
            <h3>Research</h3>
            <small>Human-reviewed interpretation</small>
          </div>
        </div>
      </div>

      <div className="explain-grid">
      <section className="research-card feature-card">
  <div className="research-card-heading">
    <div>
      <h2>SHAP Feature Explanation</h2>
      <p>Planned visualization for the trained model</p>
    </div>
    <span className="small-tag">Pending</span>
  </div>

  <div className="explanation-note">
    <strong>Current research status</strong>
    <p>
  The aggregate transplant count prediction model has been evaluated.
  However, SHAP explanations have not yet been generated. Individual
  donor–recipient compatibility analysis requires suitable
  individual-level data and a separately defined prediction target.
</p>
  </div>

  <div className="workflow-steps">
    <div className="workflow-step">
      <span>01</span>
      <div>
        <strong>Identify relevant features</strong>
        <p>Determine which input variables are suitable for the research.</p>
      </div>
    </div>

    <div className="workflow-step">
      <span>02</span>
      <div>
        <strong>Train and evaluate a model</strong>
        <p>Use an appropriate dataset and a clearly defined prediction target.</p>
      </div>
    </div>

    <div className="workflow-step">
      <span>03</span>
      <div>
        <strong>Generate SHAP explanations</strong>
        <p>Measure how input features contribute to individual model predictions.</p>
      </div>
    </div>
  </div>

  <div className="chart-footnote">
    <Info size={15} />
    <span>
      No feature importance scores or SHAP values are currently available.
      This section describes the planned research method.
    </span>
  </div>
</section>

        <section className="research-card explanation-card">
          <div className="research-card-heading">
            <div>
              <h2>How SHAP works</h2>
              <p>Understanding model explanations</p>
            </div>
            <div className="mini-icon">
              <Lightbulb size={20} />
            </div>
          </div>

          <div className="shap-example">
            <div className="shap-example-row">
              <span className="shap-dot positive" />
              <div>
                <strong>Positive contribution</strong>
                <p>A feature moves the model output higher.</p>
              </div>
              <ArrowUpRight size={18} className="positive-text" />
            </div>

            <div className="shap-example-row">
              <span className="shap-dot negative" />
              <div>
                <strong>Negative contribution</strong>
                <p>A feature moves the model output lower.</p>
              </div>
              <ArrowDownRight size={18} className="negative-text" />
            </div>
          </div>

          <div className="explanation-note">
            <strong>Research note</strong>
            <p>
              SHAP explains how input features contribute to a model's
              output. It does not prove that a feature causes an outcome
              or establish clinical suitability.
            </p>
          </div>
        </section>
      </div>

      <section className="research-card shap-summary-card">
        <div className="research-card-heading">
          <div>
            <h2>Explanation workflow</h2>
            <p>Planned steps for the research implementation</p>
          </div>
        </div>

        <div className="workflow-steps">
          <div className="workflow-step">
            <span>01</span>
            <div>
              <strong>Prepare dataset</strong>
              <p>Define features and prediction target.</p>
            </div>
          </div>

          <div className="workflow-step">
            <span>02</span>
            <div>
              <strong>Train model</strong>
              <p>Evaluate a selected machine learning model.</p>
            </div>
          </div>

          <div className="workflow-step">
            <span>03</span>
            <div>
              <strong>Generate SHAP values</strong>
              <p>Explain feature contributions.</p>
            </div>
          </div>

          <div className="workflow-step">
            <span>04</span>
            <div>
              <strong>Review explanations</strong>
              <p>Interpret results with research limitations.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ExplainableAI;
