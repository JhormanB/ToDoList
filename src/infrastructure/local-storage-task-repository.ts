import type { Task } from '../domain/task';
import type { TaskRepository } from '../domain/task-repository';

export class LocalStorageTaskRepository implements TaskRepository {
    private readonly STORAGE_KEY_PREFIX = 'todo_list_';

    private getKey(date: Date): string {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${this.STORAGE_KEY_PREFIX}${year}-${month}-${day}`;
    }

    async getTasksByDate(date: Date): Promise<Task[]> {
        const key = this.getKey(date);
        const data = localStorage.getItem(key);
        if (!data) return [];

        try {
            const parsed = JSON.parse(data);
            return parsed.map((t: any) => ({
                ...t,
                createdAt: new Date(t.createdAt)
            }));
        } catch (error) {
            console.error('Error parsing tasks from LocalStorage', error);
            return [];
        }
    }

    async saveTask(task: Task): Promise<void> {
        const key = this.getKey(task.createdAt);
        const currentTasks = await this.getTasksByDate(task.createdAt);

        const index = currentTasks.findIndex(t => t.id === task.id);
        if (index >= 0) {
            currentTasks[index] = task;
        } else {
            currentTasks.push(task);
        }

        localStorage.setItem(key, JSON.stringify(currentTasks));
    }

    async updateTask(task: Task): Promise<void> {
        await this.saveTask(task);
    }

    async deleteTask(id: string, date: Date): Promise<void> {
        const key = this.getKey(date);
        const currentTasks = await this.getTasksByDate(date);
        const filteredTasks = currentTasks.filter(t => t.id !== id);
        localStorage.setItem(key, JSON.stringify(filteredTasks));
    }
}
