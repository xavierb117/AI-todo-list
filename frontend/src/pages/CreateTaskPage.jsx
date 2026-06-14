import { useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import TaskForm from '../components/TaskForm';
import { createTask } from '../api';

function CreateTaskPage() {
  const navigate = useNavigate();

  async function handleSubmit(task) {
    await createTask(task);
    navigate('/');
  }

  return (
    <div className="page">
      <h1>Create Task</h1>
      <Navigation />
      <TaskForm onSubmit={handleSubmit} submitLabel="Submit" />
    </div>
  );
}

export default CreateTaskPage;
