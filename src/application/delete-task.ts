import type { TaskRepository } from '../domain/task-repository';

export class DeleteTask {
  private readonly repository: TaskRepository;

  constructor(repository: TaskRepository) {
    this.repository = repository;
  }

  async execute(id: string, date: Date): Promise<void> {
    await this.repository.deleteTask(id, date);
  }
}
