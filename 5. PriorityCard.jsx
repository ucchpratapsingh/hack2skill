export default function PriorityCard({ priority }) {

  const level = priority?.level || "LOW";

  const config = {
    HIGH: {
      icon: "🚨",
      title: "HIGH PRIORITY",
      className: "high"
    },
    MEDIUM: {
      icon: "⚡",
      title: "MEDIUM PRIORITY",
      className: "medium"
    },
    LOW: {
      icon: "✓",
      title: "LOW PRIORITY",
      className: "low"
    }
  };

  const current = config[level];

  return (
    <div className={`priority-card ${current.className}`}>

      <div>
        <span className="priority-icon">
          {current.icon}
        </span>

        <div>
          <strong>{current.title}</strong>

          <p>
            {priority.reason}
          </p>
        </div>
      </div>

      <span className="priority-score">
        {priority.score}/100
      </span>

    </div>
  );
}