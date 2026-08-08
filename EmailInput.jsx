import { useState } from "react";

export default function EmailInput({ onAnalyze, loading }) {
  const [email, setEmail] = useState("");

  const sampleEmail = `Hi Team,

This is a reminder that the final project proposal must be submitted by August 14 at 5:00 PM.

Please review the requirements and send the completed proposal before the deadline.

Our review meeting will also take place on Monday at 10:00 AM in Room 204.

Please come prepared with your questions.

Regards,
Dr. Sharma`;

  return (
    <div className="card email-input">
      <div className="card-header">
        <div>
          <h2>Analyze Email</h2>
          <p>Paste an email and let AI extract the important information.</p>
        </div>

        <span className="ai-badge">
          ✦ AI POWERED
        </span>
      </div>

      <textarea
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Paste email content here..."
      />

      <div className="button-row">

        <button
          className="secondary-btn"
          onClick={() => setEmail(sampleEmail)}
        >
          Load Demo
        </button>

        <button
          className="primary-btn"
          disabled={!email.trim() || loading}
          onClick={() => onAnalyze(email)}
        >
          {loading ? "Analyzing..." : "✦ Analyze Email"}
        </button>

      </div>
    </div>
  );
}