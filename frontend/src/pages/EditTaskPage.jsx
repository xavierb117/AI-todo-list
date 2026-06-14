import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navigation from '../components/Navigation';
import TaskForm from '../components/TaskForm';
import { fetchHomeTasks, updateTask } from '../api';

function EditTaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);

  useEffect(() => {
    fetchHomeTasks().then((tasks) => {
      const found = tasks.find((t) => t.id === Number(id));
      setTask(found || null);
    });
  }, [id]);

  async function handleSubmit(updatedTask) {
    await updateTask(id, updatedTask);
    navigate('/');
  }

  if (!task) {
    return (
      <div className="page">
        <h1>Edit Task</h1>
        <Navigation />
        <p>Task not found.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Edit Task</h1>
      <Navigation />
      <TaskForm
        initialValues={task}
        onSubmit={handleSubmit}
        submitLabel="Update"
      />
    </div>
  );
}

export default EditTaskPage;
