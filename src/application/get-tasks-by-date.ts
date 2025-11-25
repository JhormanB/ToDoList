import type { Task } from '../domain/task';
import type { TaskRepository } from '../domain/task-repository';

export class GetTasksByDate {
    private readonly repository: TaskRepository;

    constructor(repository: TaskRepository) {
        this.repository = repository;
    }

    async execute(date: Date): Promise<Task[]> {
        return this.repository.getTasksByDate(date);
    }
}
