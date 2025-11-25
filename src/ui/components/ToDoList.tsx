import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTaskController } from '../hooks/useTaskController';
import { TaskItem } from './TaskItem';
import { TaskModal } from './TaskModal';
import type { Task } from '../../domain/task';

export const ToDoList: React.FC = () => {
    const { tasks, currentDate, addTask, updateTask, deleteTask, toggleTaskStatus } = useTaskController();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    const formatDate = (date: Date) => {
        const options: Intl.DateTimeFormatOptions = {
            weekday: undefined,
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        const dateStr = date.toLocaleDateString('es-ES', options);
        return `Para hoy, ${dateStr}`;
    };

    const handleCreate = async (title: string, description: string) => {
        if (editingTask) {
            await updateTask({ ...editingTask, title, description });
        } else {
            await addTask(title, description);
        }
        setEditingTask(null);
    };

    const openCreateModal = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    const openEditModal = (task: Task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <header className="mb-8 text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">
                    TO DO LIST
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400 capitalize">
                    {formatDate(currentDate)}
                </p>
            </header>

            <div className="space-y-4 mb-8">
                <AnimatePresence mode='popLayout'>
                    {tasks.length === 0 ? (
                        <motion.div
                            key="empty-state"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="text-center py-12 bg-gray-50 dark:bg-gray-800/50 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700"
                        >
                            <p className="text-gray-500 dark:text-gray-400">No hay tareas para hoy.</p>
                            <button
                                onClick={openCreateModal}
                                className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
                            >
                                Comienza agregando una
                            </button>
                        </motion.div>
                    ) : (
                        tasks.map(task => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onEdit={openEditModal}
                                onDelete={deleteTask}
                                onToggleStatus={toggleTaskStatus}
                            />
                        ))
                    )}
                </AnimatePresence>
            </div>

            <button
                onClick={openCreateModal}
                className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg hover:from-blue-700 hover:to-indigo-700 transform transition-all hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 font-semibold text-lg"
            >
                + Agregar Nueva Tarea
            </button>

            <TaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleCreate}
                initialTask={editingTask}
            />
        </div>
    );
};
