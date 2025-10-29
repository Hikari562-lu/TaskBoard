import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, deleteTask } from '../redux/taskSlice';

const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString + 'T00:00:00'); 
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
};
export default function TaskItem({ task }) {
const dispatch = useDispatch();

const handleToggle = () => {
    dispatch(toggleTask(task.id)); 
};

const handleDelete = () => {
    dispatch(deleteTask(task.id)); 
};

return (
<div className={`task-item ${task.completada ? 'completed' : ''}`}> 
    <input
        type="checkbox"
        checked={task.completada}
        onChange={handleToggle}
    />
    <span style={{ flexGrow: 1 }}>
        {task.titulo}
        {task.deadline && (
            <span style={{ marginLeft: '15px', fontWeight: 'bold', color: '#e67e22', fontSize: '0.9em' }}>
                🗓️ {formatDate(task.deadline)}
            </span>
        )}
    </span>
    <button onClick={handleDelete}>
        🗑️
    </button>
    </div>
);
}