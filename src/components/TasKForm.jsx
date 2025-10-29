import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/taskSlice';

export default function TaskForm() {
const dispatch = useDispatch(); 
const [deadline, setDeadline] = useState('');

function handleSubmit(e) {
    e.preventDefault();
    const titulo = e.target.titulo.value.trim();
    
    if (!titulo) return;

    dispatch(addTask({ 
        id: Date.now(), 
        title: titulo, 
        completed: false, 
        deadline: deadline
    })); 

    e.target.reset();
    setDeadline(''); 
}

return (
    <form onSubmit={handleSubmit} className="task-form"> 
        <input 
            name="titulo" 
            placeholder="Nueva tarea" 
            required 
            type="text"
        />
        <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            title="Fecha Límite"
            style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }}
        />
        <button type="submit">
            ➕ Agregar
        </button>
    </form>
);
}