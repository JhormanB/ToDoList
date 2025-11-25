export type TaskStatus = 'Pendiente' | 'En Progreso' | 'Realizada';

export interface Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    createdAt: Date;
}
