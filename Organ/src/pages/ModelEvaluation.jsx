import { useEffect, useState } from "react";

export default function ModelEvaluation() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/model-evaluation")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch model results.");
        }
        return response.json();
      })
      .then((data) => {
        if (data.error) {
          throw new Error(data.error);
        }
        setResults(data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="page-section">Loading model evaluation...</div>;
  }

  if (error || !results) {
    return (
      <div className="page-section">
        <h1>Model Evaluation</h1>
        <p>Could not load results: {error}</p>
      </div>
    );
  }

  const metrics = [
    {
      name: "R² Score",
      value: results.r2_score,
      description: "Measures how well the model explains variation in transplant counts.",
    },
    {
      name: "MAE",
      value: results.mae,
      description: "Mean absolute difference between predicted and actual counts.",
    },
    {
      name: "RMSE",
      value: results.rmse,
      description: "Root mean squared prediction error, in recipient counts.",
    },
    {
      name: "MAPE",
      value: `${results.mape_percentage}%`,
      description: "Mean absolute percentage error.",
    },
  ];

  return (
    <div className="page-section">
      <div className="eyebrow">MODEL PERFORMANCE</div>
      <h1>Model Evaluation</h1>

      <p className="page-description">
        Exploratory evaluation of a Random Forest model predicting
        deceased donor organ transplant recipient counts using
        national aggregate annual data.
      </p>

      <h2>Evaluation Results</h2>

      <div className="metrics-grid">
        {metrics.map((metric) => (
          <div className="metric-card" key={metric.name}>
            <h3>{metric.name}</h3>
            <div className="metric-value">{metric.value}</div>
            <p>{metric.description}</p>
          </div>
        ))}
      </div>

      <h2>Experiment Details</h2>
      <p><strong>Model:</strong> {results.model}</p>
      <p><strong>Prediction target:</strong> {results.prediction_target}</p>
      <p><strong>Training period:</strong> {results.training_years}</p>
      <p><strong>Testing year:</strong> {results.testing_year}</p>
      <p><strong>Training records:</strong> {results.training_records}</p>
      <p><strong>Testing records:</strong> {results.testing_records}</p>

      <h2>Research Limitation</h2>
      <p>{results.note}</p>
      <p>
        These regression metrics evaluate aggregate transplant count
        prediction only. They do not measure individual donor-recipient
        compatibility, matching accuracy, or clinical suitability.
      </p>
    </div>
  );
}
