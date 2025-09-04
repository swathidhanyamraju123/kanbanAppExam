import React, { useState, useEffect } from 'react';
import { collection, addDoc, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import Board from './Board';

const BoardList = ({ user }) => {
  const [boards, setBoards] = useState([]);
  const [newBoardName, setNewBoardName] = useState('');
  const [selectedBoardId, setSelectedBoardId] = useState(null);

  useEffect(() => {
    // Query boards where user is owner or invited
    const q = query(
      collection(db, 'boards'),
      where('users', 'array-contains', user.email)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setBoards(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return unsubscribe;
  }, [user]);

  const createBoard = async () => {
    if (!newBoardName) return;
    const defaultColumns = ['To Do', 'In Progress', 'Done'];
    await addDoc(collection(db, 'boards'), {
      name: newBoardName,
      columns: defaultColumns,
      tasks: defaultColumns.reduce((acc, col) => ({ ...acc, [col]: [] }), {}),
      owner: user.email,
      users: [user.email],  // Owner + invited users
    });
    setNewBoardName('');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2>Your Boards</h2>
      <input
        type="text"
        placeholder="New Board Name"
        value={newBoardName}
        onChange={(e) => setNewBoardName(e.target.value)}
        style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px', marginRight: '10px' }}
      />
      <button onClick={createBoard} style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
        Create Board
      </button>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {boards.map((board) => (
          <li key={board.id} style={{ margin: '10px 0' }}>
            <button
              onClick={() => setSelectedBoardId(board.id)}
              style={{ padding: '10px', backgroundColor: '#f8f9fa', border: '1px solid #ccc', borderRadius: '5px', width: '100%', textAlign: 'left', cursor: 'pointer' }}
            >
              {board.name}
            </button>
          </li>
        ))}
      </ul>
      {selectedBoardId && <Board boardId={selectedBoardId} user={user} />}
    </div>
  );
};

export default BoardList;