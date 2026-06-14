import { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';
import TaskCard from '../components/TaskCard';
import { fetchCompletedTasks, restoreFromCompleted } from '../api';

function CompletedPage() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchCompletedTasks().then(setTasks);
  }, []);

  async function handleRestore(id) {
    await restoreFromCompleted(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="page">
      <h1>Completed</h1>
      <Navigation />
      {tasks.length === 0 ? (
        <p className="empty-message">You have no completed tasks.</p>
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

export default CompletedPage;
