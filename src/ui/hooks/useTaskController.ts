import { useState, useEffect, useCallback } from 'react';
import type { Task, TaskStatus } from '../../domain/task';
import { LocalStorageTaskRepository } from '../../infrastructure/local-storage-task-repository';
import { GetTasksByDate } from '../../application/get-tasks-by-date';
import { CreateTask } from '../../application/create-task';
import { UpdateTask } from '../../application/update-task';
import { DeleteTask } from '../../application/delete-task';

// Dependency Injection (Manual for MVP)
const repository = new LocalStorageTaskRepository();
const getTasksUseCase = new GetTasksByDate(repository);
const createTaskUseCase = new CreateTask(repository);
const updateTaskUseCase = new UpdateTask(repository);
const deleteTaskUseCase = new DeleteTask(repository);

export function useTaskController() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [currentDate, setCurrentDate] = useState<Date>(new Date());

    const loadTasks = useCallback(async () => {
        const loadedTasks = await getTasksUseCase.execute(currentDate);
        setTasks(loadedTasks);
    }, [currentDate]);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    const addTask = async (title: string, description: string) => {
        const newTask: Task = {
            id: crypto.randomUUID(),
            title,
            description,
            status: 'Pendiente',
            createdAt: currentDate,
        };
        await createTaskUseCase.execute(newTask);
        await loadTasks();
    };

    const updateTask = async (task: Task) => {
        await updateTaskUseCase.execute(task);
        await loadTasks();
    };

    const deleteTask = async (id: string) => {
        await deleteTaskUseCase.execute(id, currentDate);
        await loadTasks();
    };

    const toggleTaskStatus = async (task: Task) => {
        const nextStatus: Record<TaskStatus, TaskStatus> = {
            'Pendiente': 'En Progreso',
            'En Progreso': 'Realizada',
            'Realizada': 'Pendiente'
        };
        const updatedTask = { ...task, status: nextStatus[task.status] };
        await updateTask(updatedTask);
    };

    return {
        tasks,
        currentDate,
        setCurrentDate,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskStatus
    };
}
