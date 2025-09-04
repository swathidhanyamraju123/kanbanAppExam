import React from 'react';
import { Draggable } from 'react-beautiful-dnd';

const Task = ({ task, index }) => {
  return (
    <Draggable draggableId={task} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{
            padding: '10px',
            margin: '5px 0',
            backgroundColor: 'white',
            border: '1px solid #ccc',
            borderRadius: '5px',
            ...provided.draggableProps.style,
          }}
        >
          {task}
        </div>
      )}
    </Draggable>
  );
};

export default Task;