export default function TaskCard({ task, onDelete, onUpdate }) {
  const getBadgeClass = () => {
    if (task.status === "pending") return "badge bg-warning text-dark";
    if (task.status === "in_progress") return "badge bg-primary";
    if (task.status === "done") return "badge bg-success";
  };

  return (
    <div className="card mb-4 shadow-sm rounded-4 border-0">
      <div className="card-body">

        {/* Title + Status Badge */}
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="fw-bold mb-0">{task.title}</h5>
          <span className={getBadgeClass()} style={{ fontSize: "0.8rem" }}>
            {task.status.replace("_", " ").toUpperCase()}
          </span>
        </div>

        {/* Description */}
        <p className="text-muted mt-2">{task.description}</p>

        {/* Status Dropdown */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Update Status</label>
          <select
            className="form-select"
            value={task.status}
            onChange={(e) => onUpdate(task.id, { status: e.target.value })}
          >
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        {/* Delete Button */}
        <button className="btn btn-outline-danger rounded-3" onClick={() => onDelete(task.id)}>
          Delete Task
        </button>
      </div>
    </div>
  );
}
