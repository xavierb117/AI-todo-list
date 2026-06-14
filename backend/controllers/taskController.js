import {
  HomeTask,
  DeletedTask,
  CompletedTask,
  generateId,
} from '../data/tasks.js';

export function getHomeTasks(req, res) {
  res.json(HomeTask);
}

export function getDeletedTasks(req, res) {
  res.json(DeletedTask);
}

export function getCompletedTasks(req, res) {
  res.json(CompletedTask);
}

export function createTask(req, res) {
  const { title, description, dueDate, priority } = req.body;

  if (!title || !description || !dueDate || !priority) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const task = {
    id: generateId(),
    title,
    description,
    dueDate,
    priority,
  };

  HomeTask.unshift(task);
  res.status(201).json(task);
}

export function updateTask(req, res) {
  const { id } = req.params;
  const { title, description, dueDate, priority } = req.body;

  if (!title || !description || !dueDate || !priority) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const index = HomeTask.findIndex((t) => t.id === Number(id));
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const updatedTask = {
    id: HomeTask[index].id,
    title,
    description,
    dueDate,
    priority,
  };

  HomeTask[index] = updatedTask;
  res.json(updatedTask);
}

export function deleteTask(req, res) {
  const { id } = req.params;
  const index = HomeTask.findIndex((t) => t.id === Number(id));

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const [task] = HomeTask.splice(index, 1);
  DeletedTask.unshift(task);
  res.json(task);
}

export function completeTask(req, res) {
  const { id } = req.params;
  const index = HomeTask.findIndex((t) => t.id === Number(id));

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const [task] = HomeTask.splice(index, 1);
  CompletedTask.unshift(task);
  res.json(task);
}

export function restoreFromDeleted(req, res) {
  const { id } = req.params;
  const index = DeletedTask.findIndex((t) => t.id === Number(id));

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const [task] = DeletedTask.splice(index, 1);
  HomeTask.unshift(task);
  res.json(task);
}

export function restoreFromCompleted(req, res) {
  const { id } = req.params;
  const index = CompletedTask.findIndex((t) => t.id === Number(id));

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const [task] = CompletedTask.splice(index, 1);
  HomeTask.unshift(task);
  res.json(task);
}

export function resetAllTasks(req, res) {
  HomeTask.length = 0;
  DeletedTask.length = 0;
  CompletedTask.length = 0;
  res.json({ message: 'All tasks reset' });
}
