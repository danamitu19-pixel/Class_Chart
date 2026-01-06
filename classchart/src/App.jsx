import React, { useState } from 'react';
import './App.css';

const INITIAL_STUDENTS = [
  {id: 1, name: "Anna", history: [2, 3]},
  {id: 2, name: "Bjørn", history: [1, 4]},
  {id: 3, name: "Cecilie", history: [5, 6]},
  {id: 4, name: "David", history: [8, 9]},
  {id: 5, name: "Eva", history: [7, 10]},
  {id: 6, name: "Fredrik", history: [15, 11]},
  {id: 7, name: "Guro", history: [12, 13]},
  {id: 8, name: "Henrik", history: [14, 2]},
  {id: 9, name: "Ingrid", history: [9, 1]},
  {id: 10, name: "Jonas", history: [12, 3]},
  {id: 11, name: "Kari", history: [4, 5]},
  {id: 12, name: "Lars", history: [10, 6]},
  {id: 13, name: "Mona", history: [15, 7]},
  {id: 14, name: "Nina", history: [8, 11]},
  {id: 15, name: "Ole", history: [13, 14]},
  {id: 16, name: "Pia", history: [1, 2]},
  {id: 17, name: "Quang", history: [3, 4]},
  {id: 18, name: "Ragnhild", history: [5, 6]},
  {id: 19, name: "Sindre", history: [7, 8]},
  {id: 20, name: "Tina", history: [9, 10]},   

];



function App() {
  const generateSmartMap = (allStudents) => {
  let bestAttempt = null;
  let bestScore = -Infinity;
  for (let i = 0; i < 500; i++) {
    const currentAttempt = [...allStudents].sort(() => Math.random() - 0.5);
    let currentScore = 0;
    for (let j = 0; j < currentAttempt.length; j += 4) {
      const group = currentAttempt.slice(j, j + 4);
      if (group.length < 4) continue;

      const [s1, s2, s3, s4] = group;

      if (!s1 || !s2) continue;
      if (!s1.history.includes(s2.id)) currentScore += 100;

      if (!s3 || !s4) continue;
      if (!s3.history.includes(s4.id)) currentScore += 100;

      const hasOldFriend = 
        s1.history.includes(s3.id) || s1.history.includes(s4.id) ||
        s2.history.includes(s3.id) || s2.history.includes(s4.id);
      if (hasOldFriend) {
        currentScore += 50;

      }
    }
    if (currentScore > bestScore) {
      bestScore = currentScore;
      bestAttempt = currentAttempt;
    }
  }
  return bestAttempt;
};

  
  const [students, setStudents] = useState(INITIAL_STUDENTS);

  const shuffleStudents = () => {
    const optimizedMap = generateSmartMap(students);
    setStudents(optimizedMap);

    console.log("New seating arrangement:");
  };

    const renderColumn = (startDeskIndex, count) => {
    const desks = [];
    for (let i = 0; i < count; i++) {
      const studentIndex = (startDeskIndex + i) * 2;
      const s1 = students[studentIndex];
      const s2 = students[studentIndex + 1];
      
      desks.push(
        <div className="desk-pair" key={i}>
          <div className="seat">{s1 ? s1.name : ""}</div>
          <div className="seat">{s2 ? s2.name : ""}</div>
        </div>
      );
    }
    return <div className="desk-column">{desks}</div>;
  };

  return (
    <div className="app-container">
      <div className="header-section">
        <h1 className="title">KLASSEKART 🌻</h1>
        <button className="generate-btn" onClick={shuffleStudents}>
          Generer nytt kart
        </button>
      </div>

      <div className="classroom-grid">
        {/* Left: 4 desks */}
        {renderColumn(0, 4)}
        
        {/* Middle: 5 desks */}
        {renderColumn(4, 5)}
        
        {/* Right: 4 desks */}
        {renderColumn(9, 4)}
      </div>
    </div>
  );
}

export default App;