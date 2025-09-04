import React, { useState } from 'react';
import { Droppable } from 'react-beautiful-dnd';
import Task from './Task';

const Column = ({ column, tasks, addTask }) => {
  const [newTaskText, setNewTaskText] = useState('');

  const handleAddTask = (e) => {
    e.preventDefault();
    addTask(column, newTaskText);
    setNewTaskText('');
  };

  return (
    <div style={{ flex: '1 1 300px', margin: '10px', padding: '10px', backgroundColor: '#e9ecef', borderRadius: '10px' }}>
      <h3 style={{ textAlign: 'center' }}>{column}</h3>
      <Droppable droppableId={column}>
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps} style={{ minHeight: '200px' }}>
            {tasks.map((task, index) => (
              <Task key={task} task={task} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
      <form onSubmit={handleAddTask} style={{ marginTop: '10px' }}>
        <input
          type="text"
          placeholder="New Task"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          style={{ padding: '5px', border: '1px solid #ccc', borderRadius: '5px', width: '70%' }}
        />
        <button type="submit" style={{ padding: '5px 10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginLeft: '10px' }}>
          Add
        </button>
      </form>
    </div>
  );
};

export default Column;