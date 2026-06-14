function TaskCard({ task, onEdit, onDelete, onComplete, onRestore, showRestore }) {
  return (
    <div className="task-card">
      <h2 className="task-title">{task.title}</h2>
      <p className="task-description">{task.description}</p>
      <p className="task-date">Due: {task.dueDate}</p>
      <p className="task-priority">Priority: {task.priority}</p>
      <div className="task-actions">
        {showRestore ? (
          <button type="button" className="action-button restore-button" onClick={onRestore}>
            Restore
          </button>
        ) : (
          <>
            <button type="button" className="action-button edit-button" onClick={onEdit}>
              Edit
            </button>
            <button type="button" className="action-button delete-button" onClick={onDelete}>
              Delete
            </button>
            <button type="button" className="action-button complete-button" onClick={onComplete}>
              Complete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
