import type { Task } from './task';

export interface TaskRepository {
    getTasksByDate(date: Date): Promise<Task[]>;
    saveTask(task: Task): Promise<void>;
    updateTask(task: Task): Promise<void>;
    deleteTask(id: string, date: Date): Promise<void>;
}
