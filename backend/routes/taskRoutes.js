import { Router } from 'express';
import {
  getHomeTasks,
  getDeletedTasks,
  getCompletedTasks,
  createTask,
  updateTask,
  deleteTask,
  completeTask,
  restoreFromDeleted,
  restoreFromCompleted,
  resetAllTasks,
} from '../controllers/taskController.js';

const router = Router();

router.post('/reset', resetAllTasks);

router.get('/home', getHomeTasks);
router.get('/deleted', getDeletedTasks);
router.get('/completed', getCompletedTasks);
router.post('/', createTask);
router.put('/:id', updateTask);
router.post('/:id/delete', deleteTask);
router.post('/:id/complete', completeTask);
router.post('/:id/restore-deleted', restoreFromDeleted);
router.post('/:id/restore-completed', restoreFromCompleted);

export default router;
