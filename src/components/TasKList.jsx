import React from 'react';
import { useSelector } from 'react-redux';
import TaskItem from './TasKItem';

export default function TaskList() {
  const tasks = useSelector(state => state.tasks.tasks);

  const completedCount = tasks.filter(task => task.completada).length;

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completada && !b.completada) return 1;
    if (!a.completada && b.completada) return -1;
    return 0;
  });

  return (
        <div className="task-counters"> 
            <h2>✅ Tareas Completadas: **{completedCount}** / {tasks.length}</h2>

            <h3>Tareas:</h3>
            {sortedTasks.length === 0 ? (
                <p>No hay tareas. ¡Hora de agregar la primera!</p>
            ) : (
                sortedTasks.map(task => (
                    <TaskItem key={task.id} task={task} />
                ))
            )}
        </div>
  );
}