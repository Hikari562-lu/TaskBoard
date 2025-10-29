import React from 'react';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';

export default function App() {
  return (
    <Provider store={store}>
      <div className="taskboard-container">
        <header style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
            <img 
                src="/UDV1.png"
                alt="Logo Universidad" 
                style={{ height: '70px', marginRight: '50px' }}
            />
            <h1>TaskBoard de la Universidad</h1>
        </header>
        <TaskForm />
        <hr />
        <TaskList />
      </div>
    </Provider>
  );
}