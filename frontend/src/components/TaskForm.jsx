import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function TaskForm({ initialValues, onSubmit, submitLabel }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(initialValues?.title || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [dueDate, setDueDate] = useState(initialValues?.dueDate || '');
  const [priority, setPriority] = useState(initialValues?.priority || '');

  const isValid = title && description && dueDate && priority;

  function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;
    onSubmit({ title, description, dueDate, priority });
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="form-field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="form-field">
        <label htmlFor="dueDate">Due Date</label>
        <input
          id="dueDate"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>
      <div className="form-field">
        <label htmlFor="priority">Priority Level</label>
        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="">Select priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="submit" className="submit-button" disabled={!isValid}>
          {submitLabel}
        </button>
        <button type="button" className="cancel-button" onClick={() => navigate('/')}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
