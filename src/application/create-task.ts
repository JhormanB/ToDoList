import type { Task } from '../domain/task';
import type { TaskRepository } from '../domain/task-repository';

export class CreateTask {
    private readonly repository: TaskRepository;

    constructor(repository: TaskRepository) {
        this.repository = repository;
    }

    async execute(task: Task): Promise<void> {
        if (!task.title) {
            throw new Error('Task title is required');
        }
        await this.repository.saveTask(task);
    }
}
