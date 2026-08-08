export default function TaskList({ tasks = [] }) {

  return (
    <div className="card">

      <div className="section-heading">
        <h3>✅ Tasks & Deadlines</h3>
        <span>{tasks.length} tasks</span>
      </div>

      {tasks.length === 0 ? (
        <p className="muted">
          No actionable tasks detected.
        </p>
      ) : (
        tasks.map((task, index) => (

          <div className="task" key={index}>

            <div className="task-checkbox">
              ✓
            </div>

            <div className="task-content">

              <strong>
                {task.task}
              </strong>

              <small>
                {task.deadline || "No deadline specified"}
              </small>

            </div>

            <span className={`urgency ${task.urgency}`}>
              {task.urgency}
            </span>

          </div>

        ))
      )}

    </div>
  );
}