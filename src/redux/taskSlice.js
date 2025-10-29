import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: action.payload.id,
        titulo: action.payload.title,
        completada: action.payload.completed,
        deadline: action.payload.deadline || null, 
      };
      state.tasks.push(newTask);
    },
    toggleTask: (state, action) => {
      const idToToggle = action.payload;
      const existingTask = state.tasks.find(task => task.id === idToToggle);
      if (existingTask) {
        existingTask.completada = !existingTask.completada;
      }
    },
    deleteTask: (state, action) => {
      const idToDelete = action.payload;
      state.tasks = state.tasks.filter(task => task.id !== idToDelete);
    },
  },
});

export const { addTask, toggleTask, deleteTask } = taskSlice.actions;
export default taskSlice.reducer;