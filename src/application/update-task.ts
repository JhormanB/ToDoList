import type { Task } from '../domain/task';
import type { TaskRepository } from '../domain/task-repository';

export class UpdateTask {
  private readonly repository: TaskRepository;

  constructor(repository: TaskRepository) {
    this.repository = repository;
  }

  async execute(task: Task): Promise<void> {
    await this.repository.updateTask(task);
  }
}
