import PriorityCard from "./PriorityCard";
import TaskList from "./TaskList";
import SecurityCard from "./SecurityCard";
import SmartReply from "./SmartReply";
import CalendarEvent from "./CalendarEvent";

export default function AnalysisPanel({ analysis, loading }) {

  if (loading) {
    return (
      <div className="card loading-card">
        <div className="loader">✦</div>
        <h3>AI is analyzing your email...</h3>
        <p>
          Extracting priority, tasks, deadlines and security signals.
        </p>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="card empty-card">
        <div className="empty-icon">✉</div>
        <h3>No analysis yet</h3>
        <p>
          Paste an email and click Analyze Email.
        </p>
      </div>
    );
  }

  return (
    <div className="analysis">

      <PriorityCard
        priority={analysis.priority}
      />

      <div className="card">
        <h3>📧 AI Summary</h3>

        <p className="summary">
          {analysis.summary}
        </p>
      </div>

      <div className="card">
        <h3>🏷 Category</h3>

        <span className="category">
          {analysis.category}
        </span>
      </div>

      <TaskList tasks={analysis.tasks} />

      <SecurityCard
        security={analysis.security}
      />

      {analysis.meeting?.isMeeting && (
        <CalendarEvent
          meeting={analysis.meeting}
        />
      )}

      <SmartReply
        replies={analysis.replies}
      />

    </div>
  );
}