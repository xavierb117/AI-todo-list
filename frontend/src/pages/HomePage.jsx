import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import TaskCard from '../components/TaskCard';
import { fetchHomeTasks, deleteTask, completeTask } from '../api';

function HomePage() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHomeTasks().then(setTasks);
  }, []);

  async function handleDelete(id) {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  async function handleComplete(id) {
    await completeTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="page">
      <h1>Home</h1>
      <Navigation />
      {tasks.length === 0 ? (
        <p className="empty-message">You have no tasks.</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={() => navigate(`/edit/${task.id}`)}
              onDelete={() => handleDelete(task.id)}
              onComplete={() => handleComplete(task.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;
