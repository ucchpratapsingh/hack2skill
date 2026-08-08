export default function SecurityCard({ security }) {

  const dangerous =
    security.classification === "Likely Phishing" ||
    security.classification === "Suspicious";

  return (
    <div className={`card security-card ${dangerous ? "danger" : "safe"}`}>

      <div className="security-header">

        <div className="security-icon">
          {dangerous ? "⚠️" : "🛡️"}
        </div>

        <div>
          <h3>
            Email Security
          </h3>

          <strong>
            {security.classification}
          </strong>
        </div>

        <span className="confidence">
          {security.confidence}
        </span>

      </div>

      <div className="security-indicators">

        {security.indicators?.map((indicator, index) => (
          <div key={index}>
            • {indicator}
          </div>
        ))}

      </div>

    </div>
  );
}