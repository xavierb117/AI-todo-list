const API_BASE = 'http://localhost:3001/api/tasks';

export async function fetchHomeTasks() {
  const res = await fetch(`${API_BASE}/home`);
  return res.json();
}

export async function fetchDeletedTasks() {
  const res = await fetch(`${API_BASE}/deleted`);
  return res.json();
}

export async function fetchCompletedTasks() {
  const res = await fetch(`${API_BASE}/completed`);
  return res.json();
}

export async function createTask(task) {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });
  return res.json();
}

export async function updateTask(id, task) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });
  return res.json();
}

export async function deleteTask(id) {
  const res = await fetch(`${API_BASE}/${id}/delete`, { method: 'POST' });
  return res.json();
}

export async function completeTask(id) {
  const res = await fetch(`${API_BASE}/${id}/complete`, { method: 'POST' });
  return res.json();
}

export async function restoreFromDeleted(id) {
  const res = await fetch(`${API_BASE}/${id}/restore-deleted`, { method: 'POST' });
  return res.json();
}

export async function restoreFromCompleted(id) {
  const res = await fetch(`${API_BASE}/${id}/restore-completed`, { method: 'POST' });
  return res.json();
}
