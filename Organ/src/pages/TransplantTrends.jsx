
import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const ORGAN_COLORS = {
  Heart: "#14b8a6",
  Kidney: "#6366f1",
  "Kidney-Pancreas": "#f59e0b",
  Liver: "#ec4899",
  Lung: "#0ea5e9",
  Pancreas: "#8b5cf6",
};

export default function TransplantTrends() {
  const [chartData, setChartData] = useState([]);
  const [organs, setOrgans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/sheet/Overview%20-%20National"
        );

        if (!response.ok) {
          throw new Error("Unable to connect to the research API.");
        }

        const result = await response.json();

        if (result.error) {
          throw new Error(result.error);
        }

        const rows = result.data || [];

        const yearlyData = {};
        const organNames = new Set();

        function parseNumber(value) {
          if (
            value === null ||
            value === undefined ||
            String(value).trim() === "" ||
            String(value).trim() === "."
          ) {
            return 0;
          }

          const number = Number(
            String(value).replace(/,/g, "").trim()
          );

          return Number.isFinite(number) ? number : 0;
        }

        rows.forEach((row) => {
          const year = row.Year;
          const organ = row.Organ;

          if (!year || !organ || organ === "All") {
            return;
          }

          const deceased = parseNumber(
            row[
              "Number of deceased donor organ transplant recipients"
            ]
          );

          const living = parseNumber(
            row[
              "Number of living donor organ transplant recipients"
            ]
          );

          const totalRecipients = deceased + living;

          if (!yearlyData[year]) {
            yearlyData[year] = {
              year: String(year),
            };
          }

          yearlyData[year][organ] = totalRecipients;
          organNames.add(organ);
        });

        const sortedData = Object.values(yearlyData).sort(
          (a, b) => Number(a.year) - Number(b.year)
        );

        setChartData(sortedData);
        setOrgans(
          Array.from(organNames).sort()
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return <p>Loading transplant trends...</p>;
  }

  if (error) {
    return <p>Unable to load chart: {error}</p>;
  }

  return (
    <div className="page-section">
      <div className="eyebrow">RESEARCH ANALYTICS</div>

      <h1>Yearly Organ Transplant Trends</h1>

      <p className="page-description">
        Explore annual transplant recipient statistics
        from the national research dataset.
      </p>

      <div className="overview-bottom-card">
        <h3>Transplants by Organ and Year</h3>

        {chartData.length > 0 && organs.length > 0 ? (
          <div style={{ width: "100%", height: 400 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="year" />

                <YAxis />

                <Tooltip />

                <Legend />

                {organs.map((organ) => (
                  <Line
                    key={organ}
                    type="monotone"
                    dataKey={organ}
                    stroke={ORGAN_COLORS[organ] || "#64748b"}
                    strokeWidth={2}
                    connectNulls
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p>No usable transplant recipient records were found.</p>
        )}
      </div>

      <div className="overview-disclaimer">
        <p>
          Total recipients are calculated by adding deceased
          donor and living donor transplant recipients.
          Missing or unavailable values are treated as zero.
          These are aggregated historical statistics, not
          individual compatibility predictions or clinical
          recommendations.
        </p>
      </div>
    </div>
  );
}
