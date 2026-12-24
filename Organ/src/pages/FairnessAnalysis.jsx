
import { useEffect, useState } from "react";
import {
  ShieldCheck,
  Info,
  Users,
  Scale,
  PieChart as PieChartIcon,
  Clock,
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

function FairnessAnalysis() {
  const [genderData, setGenderData] = useState(null);
  const [ageData, setAgeData] = useState(null);
  const [error, setError] = useState("");
  const [ageError, setAgeError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/gender-analysis")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch gender analysis.");
        }
        return response.json();
      })
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setGenderData(data);
      })
      .catch((err) => setError(err.message));

    fetch("http://127.0.0.1:8000/age-analysis")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch age analysis.");
        }
        return response.json();
      })
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setAgeData(data);
      })
      .catch((err) => setAgeError(err.message));
  }, []);

  const genderChartData = genderData
    ? [
        { name: "Male", value: genderData.male_percentage },
        { name: "Female", value: genderData.female_percentage },
      ]
    : [];

  const ageChartData = ageData
    ? ageData.data.filter((item) => item.transplants !== null)
    : [];

  const upcomingAnalyses = [
    {
      title: "Race Distribution",
      description:
        "Explore recorded transplant counts across the racial categories available in the dataset.",
    },
    {
      title: "Insurance Distribution",
      description:
        "Examine transplant counts across different insurance categories.",
    },
  ];

  const fairnessMetrics = [
    {
      title: "Demographic Parity",
      description:
        "Compares the rate of positive model outcomes across demographic groups.",
    },
    {
      title: "Equal Opportunity",
      description:
        "Compares true-positive rates across groups of qualified individuals.",
    },
    {
      title: "Equalized Odds",
      description:
        "Compares true-positive and false-positive rates across groups.",
    },
  ];

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">RESPONSIBLE AI</p>
          <h1>Fairness Analysis</h1>
          <p className="page-description">
            A demographic analysis of public organ transplantation
            statistics to explore fairness considerations in
            AI-assisted donor-recipient matching research.
          </p>
        </div>

        <div className="heading-icon">
          <ShieldCheck size={30} />
        </div>
      </div>

      {/* Research Disclaimer */}
      <div className="notice-box">
        <Info size={20} />
        <p>
          This analysis uses aggregated public transplant data.
          Demographic differences in recorded transplant counts
          do not establish discrimination or unequal access.
          No individual matching decisions are evaluated.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="fairness-summary-grid">
        <div className="fairness-summary-card">
          <div className="summary-icon">
            <Users size={22} />
          </div>

          <div>
            <p>Analysis Scope</p>
            <h3>Group Fairness</h3>
            <span>Demographic statistics</span>
          </div>
        </div>

        <div className="fairness-summary-card">
          <div className="summary-icon purple">
            <Scale size={22} />
          </div>

          <div>
            <p>Model Status</p>
            <h3>Not Evaluated</h3>
<span>Individual-level matching fairness not evaluated</span>
          </div>
        </div>
      </div>

      {/* Gender Analysis */}
      <div className="fairness-section">
        <div className="section-heading">
          <div>
            <h2>Gender Distribution</h2>
            <p>Reported transplant counts by recipient gender</p>
          </div>

          <span className="sample-tag">Dataset Analysis</span>
        </div>

        {error && <p>{error}</p>}

        {!genderData && !error && (
          <p>Loading gender analysis...</p>
        )}

        {genderData && (
          <>
            <div className="fairness-metrics-list">
              <div className="fairness-metric-card">
                <div className="metric-content">
                  <h3>Male Recipients</h3>
                  <p>
                    {genderData.male_transplants.toLocaleString()}
                    {" "}reported transplants
                  </p>
                </div>
                <strong>{genderData.male_percentage}%</strong>
              </div>

              <div className="fairness-metric-card">
                <div className="metric-content">
                  <h3>Female Recipients</h3>
                  <p>
                    {genderData.female_transplants.toLocaleString()}
                    {" "}reported transplants
                  </p>
                </div>
                <strong>{genderData.female_percentage}%</strong>
              </div>

              <div className="fairness-metric-card">
                <div className="metric-content">
                  <h3>Total Reported Transplants</h3>
                  <p>
                    Based on the national All Centers aggregate
                  </p>
                </div>
                <strong>
                  {genderData.reported_total.toLocaleString()}
                </strong>
              </div>
            </div>

            <div className="fairness-research-note">
              <div className="section-heading">
                <div>
                  <h3>
                    <PieChartIcon
                      size={18}
                      style={{
                        display: "inline",
                        marginRight: "8px",
                      }}
                    />
                    Gender Distribution Chart
                  </h3>
                  <p>Percentage of reported transplant recipients</p>
                </div>
              </div>

              <div style={{ width: "100%", height: "300px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={genderChartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={100}
                      paddingAngle={3}
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      <Cell fill="#3986D9" />
                      <Cell fill="#D477A5" />
                    </Pie>

                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <p>
                Male: {genderData.male_percentage}% |
                Female: {genderData.female_percentage}%
              </p>
            </div>

            <div className="fairness-research-note">
              <h3>Research Interpretation</h3>
              <p>
                The recorded transplant distribution shows
                {` ${genderData.male_percentage}% `}
                male recipients and
                {` ${genderData.female_percentage}% `}
                female recipients among the reported counts.
              </p>
              <p>
                These percentages describe recorded transplant
                recipients only. They do not measure access rates
                because eligible population and waiting-list
                denominators are unavailable.
              </p>
              <p>{genderData.note}</p>
            </div>
          </>
        )}
      </div>

      {/* Age Analysis */}
      <div className="fairness-section">
        <div className="section-heading">
          <div>
            <h2>Recipient Age Distribution</h2>
            <p>
              National transplant counts across recipient age groups
            </p>
          </div>

          <span className="sample-tag">Dataset Analysis</span>
        </div>

        {ageError && <p>{ageError}</p>}

        {!ageData && !ageError && (
          <p>Loading age analysis...</p>
        )}

        {ageData && (
          <>
            <div className="fairness-metrics-list">
              <div className="fairness-metric-card">
                <div className="metric-content">
                  <h3>Total Transplants</h3>
                  <p>National aggregate record</p>
                </div>
                <strong>
                  {ageData.total_transplants.toLocaleString()}
                </strong>
              </div>
            </div>

            <div className="fairness-research-note">
              <h3>Age Distribution Chart</h3>
              <p>
                Number of reported transplants in each recipient
                age group.
              </p>

              <div style={{ width: "100%", height: "350px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={ageChartData}
                    margin={{
                      top: 20,
                      right: 20,
                      left: 10,
                      bottom: 10,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />

                    <XAxis dataKey="age_group" />

                    <YAxis
                      tickFormatter={(value) =>
                        value.toLocaleString()
                      }
                    />

                    <Tooltip
                      formatter={(value) => [
                        value.toLocaleString(),
                        "Transplants",
                      ]}
                    />

                    <Bar
                      dataKey="transplants"
                      fill="#3986D9"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="fairness-research-note">
              <h3>Age Group Details</h3>

              <div className="fairness-metrics-list">
                {ageData.data.map((item) => (
                  <div
                    className="fairness-metric-card"
                    key={item.age_group}
                  >
                    <div className="metric-content">
                      <h3>{item.age_group}</h3>
                      <p>
                        {item.transplants !== null
                          ? `${item.transplants.toLocaleString()} transplants`
                          : "Value unavailable"}
                      </p>
                    </div>

                    <strong>
                      {item.percentage !== null
                        ? `${item.percentage}%`
                        : "N/A"}
                    </strong>
                  </div>
                ))}
              </div>
            </div>

            <p>{ageData.note}</p>
          </>
        )}
      </div>

      {/* Upcoming Demographic Analysis */}
      <div className="fairness-section">
        <div className="section-heading">
          <div>
            <h2>Other Demographic Analysis</h2>
            <p>
              Additional dimensions available in the public dataset
            </p>
          </div>

          <span className="sample-tag">Upcoming</span>
        </div>

        <div className="fairness-metrics-list">
          {upcomingAnalyses.map((item, index) => (
            <div
              className="fairness-metric-card"
              key={item.title}
            >
              <div className="metric-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="metric-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span className="metric-status">
                <Clock
                  size={13}
                  style={{
                    display: "inline",
                    marginRight: "5px",
                  }}
                />
                Planned
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Fairness Metrics */}
      <div className="fairness-section">
        <div className="section-heading">
          <div>
            <h2>Model Fairness Metrics</h2>
            <p>Measures proposed for future model evaluation</p>
          </div>

          <span className="sample-tag">Proposed</span>
        </div>

        <div className="fairness-metrics-list">
          {fairnessMetrics.map((metric, index) => (
            <div
              className="fairness-metric-card"
              key={metric.title}
            >
              <div className="metric-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="metric-content">
                <h3>{metric.title}</h3>
                <p>{metric.description}</p>
              </div>

              <span className="metric-status">Planned</span>
            </div>
          ))}
        </div>
      </div>

      {/* Research Limitations */}
      <div className="fairness-research-note">
        <h3>Research Limitations</h3>

        <p>
          The available dataset contains aggregated transplant
          statistics rather than individual donor-recipient
          matching records. Therefore, the current analysis
          supports descriptive demographic comparisons but
          cannot establish individual-level fairness or
          validate an AI matching model.
        </p>

        <p>
          Suppressed and unavailable values are excluded from
          calculations. Future model fairness evaluation would
          require suitable individual-level data, relevant
          clinical context, and appropriate research approval.
        </p>
      </div>
    </div>
  );
}

export default FairnessAnalysis;
