import { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';
import TaskCard from '../components/TaskCard';
import { fetchDeletedTasks, restoreFromDeleted } from '../api';

function DeletedPage() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchDeletedTasks().then(setTasks);
  }, []);

  async function handleRestore(id) {
    await restoreFromDeleted(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="page">
      <h1>Deleted</h1>
      <Navigation />
      {tasks.length === 0 ? (
        <p className="empty-message">You have no deleted tasks.</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              showRestore
              onRestore={() => handleRestore(task.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default DeletedPage;
