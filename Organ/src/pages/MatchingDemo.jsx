import { useState } from "react";
import { Users, Info, Play, RotateCcw } from "lucide-react";

function MatchingDemo({ onSubmitSample }) {
  const [donorId, setDonorId] = useState("DONOR-001");
  const [recipientId, setRecipientId] = useState("RECIPIENT-001");
  const [donorGroup, setDonorGroup] = useState("A");
  const [recipientGroup, setRecipientGroup] = useState("A");
  const [submitted, setSubmitted] = useState(false);

  function handleDemo() {
  const sample = {
    donorId,
    recipientId,
    donorGroup,
    recipientGroup,
  };

  onSubmitSample(sample);
  setSubmitted(true);
}

  function resetDemo() {
    setDonorId("DONOR-001");
    setRecipientId("RECIPIENT-001");
    setDonorGroup("A");
    setRecipientGroup("A");
    setSubmitted(false);
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">INTERACTIVE RESEARCH DEMO</p>
          <h1>Matching Demo</h1>
          <p className="page-description">
            Explore a sample donor-recipient data entry workflow.
          </p>
        </div>

        <div className="heading-icon">
          <Users size={30} />
        </div>
      </div>

      <div className="notice-box">
        <Info size={20} />
        <p>
          Use fictional sample data only. This demonstration does not
          calculate medical compatibility or recommend real transplants.
        </p>
      </div>

      <div className="matching-form-grid">
        <div className="matching-form-card">
          <h2>Donor Sample</h2>
          <p>Enter fictional donor information</p>

          <label>Donor ID</label>
          <input
            value={donorId}
            onChange={(e) => {
              setDonorId(e.target.value);
              setSubmitted(false);
            }}
            placeholder="Enter donor ID"
          />

          <label>Sample Blood Group</label>
          <select
            value={donorGroup}
            onChange={(e) => {
              setDonorGroup(e.target.value);
              setSubmitted(false);
            }}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="AB">AB</option>
            <option value="O">O</option>
          </select>
        </div>

        <div className="matching-form-card">
          <h2>Recipient Sample</h2>
          <p>Enter fictional recipient information</p>

          <label>Recipient ID</label>
          <input
            value={recipientId}
            onChange={(e) => {
              setRecipientId(e.target.value);
              setSubmitted(false);
            }}
            placeholder="Enter recipient ID"
          />

          <label>Sample Blood Group</label>
          <select
            value={recipientGroup}
            onChange={(e) => {
              setRecipientGroup(e.target.value);
              setSubmitted(false);
            }}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="AB">AB</option>
            <option value="O">O</option>
          </select>
        </div>
      </div>

      <div className="matching-actions">
        <button onClick={handleDemo} className="matching-run-button">
          <Play size={18} />
          Run Demo
        </button>

        <button onClick={resetDemo} className="matching-reset-button">
          <RotateCcw size={18} />
          Reset
        </button>
      </div>

      {submitted && (
        <div className="matching-demo-result">
          <h2>Demo Submitted</h2>
          <p>
            Sample records <strong>{donorId || "Donor"}</strong> and{" "}
            <strong>{recipientId || "Recipient"}</strong> have been
            entered into the demonstration workflow.
          </p>
          <p>
            Selected sample groups: Donor <strong>{donorGroup}</strong>,
            Recipient <strong>{recipientGroup}</strong>.
          </p>
          <span>
            No compatibility score or transplant recommendation was
            generated.
          </span>
        </div>
      )}
    </div>
  );
}

export default MatchingDemo;