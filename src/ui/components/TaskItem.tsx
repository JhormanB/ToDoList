import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { Task } from '../../domain/task';

interface TaskItemProps {
    task: Task;
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
    onToggleStatus: (task: Task) => void;
}

const puffVariants: Variants = {
    hidden: {
        opacity: 0,
        scale: 0.5,
        filter: 'blur(10px)',
        transition: { duration: 0.5, ease: "backIn" }
    },
    visible: {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 20,
            duration: 0.8
        }
    },
    exit: {
        opacity: 0,
        scale: 1.5,
        filter: 'blur(20px)',
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

export const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onDelete, onToggleStatus }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const statusColors = {
        'Pendiente': 'bg-yellow-100 text-yellow-800 border-yellow-200',
        'En Progreso': 'bg-blue-100 text-blue-800 border-blue-200',
        'Realizada': 'bg-green-100 text-green-800 border-green-200'
    };

    return (
        <motion.div
            layout
            variants={puffVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-shadow duration-200 hover:shadow-md ${isExpanded ? 'ring-2 ring-blue-500/20' : ''}`}
        >
            <div
                className="p-4 cursor-pointer flex items-center justify-between"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center space-x-3 flex-1">
                    <div
                        className={`w-3 h-3 rounded-full flex-shrink-0 ${task.status === 'Realizada' ? 'bg-green-500' :
                            task.status === 'En Progreso' ? 'bg-blue-500' : 'bg-yellow-500'
                            }`}
                    />
                    <h3 className={`font-medium text-gray-900 dark:text-white ${task.status === 'Realizada' ? 'line-through text-gray-500 dark:text-gray-400' : ''}`}>
                        {task.title}
                    </h3>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full border ${statusColors[task.status]} ml-2`}>
                    {task.status}
                </span>
            </div>

            {isExpanded && (
                <div className="px-4 pb-4 pt-0 border-t border-gray-100 dark:border-gray-700 mt-2">
                    <div className="mt-3 text-gray-600 dark:text-gray-300 text-sm whitespace-pre-wrap">
                        {task.description || <span className="italic text-gray-400">Sin descripción</span>}
                    </div>

                    <div className="flex justify-end space-x-2 mt-4 pt-2 border-t border-gray-50 dark:border-gray-700">
                        <button
                            onClick={(e) => { e.stopPropagation(); onToggleStatus(task); }}
                            className="px-3 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded dark:text-blue-400 dark:hover:bg-gray-700 transition-colors"
                        >
                            Cambiar Estado
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); onEdit(task); }}
                            className="px-3 py-1 text-xs font-medium text-gray-600 hover:bg-gray-50 rounded dark:text-gray-400 dark:hover:bg-gray-700 transition-colors"
                        >
                            Editar
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
                            className="px-3 py-1 text-xs font-medium text-red-600 hover:bg-red-50 rounded dark:text-red-400 dark:hover:bg-gray-700 transition-colors"
                        >
                            Eliminar
                        </button>
                    </div>
                </div>
            )}
        </motion.div>
    );
};
