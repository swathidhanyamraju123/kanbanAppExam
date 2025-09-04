import React, { useState, useEffect } from 'react';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { DragDropContext } from 'react-beautiful-dnd';
import Column from './Column';


const Board = ({ boardId, user }) => {
  const [board, setBoard] = useState(null);

  useEffect(() => {
    const boardRef = doc(db, 'boards', boardId);
    const unsubscribe = onSnapshot(boardRef, (docSnap) => {
      if (docSnap.exists()) {
        setBoard({ id: docSnap.id, ...docSnap.data() });
      }
    });
    return unsubscribe;
  }, [boardId]);

  const onDragEnd = async (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const newTasks = { ...board.tasks };
    newTasks[source.droppableId].splice(source.index, 1);
    newTasks[destination.droppableId].splice(destination.index, 0, draggableId);

    await updateDoc(doc(db, 'boards', boardId), { tasks: newTasks });
  };

  const addTask = async (column, taskText) => {
    if (!taskText) return;
    const newTasks = { ...board.tasks };
    newTasks[column].push(taskText);  // Simple text tasks for simplicity
    await updateDoc(doc(db, 'boards', boardId), { tasks: newTasks });
  };

  if (!board) return <p>Loading...</p>;

  return (
    <div style={{ marginTop: '20px' }}>
      <h2>{board.name}</h2>
      {/* <Invite boardId={boardId} user={user} /> */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>  {/* Responsive wrap */}
          {board.columns.map((column) => (
            <Column key={column} column={column} tasks={board.tasks[column]} addTask={addTask} />
          ))}
        </div>
      </DragDropContext>
    </div>
  );
};

export default Board;