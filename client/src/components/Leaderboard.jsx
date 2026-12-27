import React from 'react'
import {useData} from '../context/Data.context'

const Leaderboard = () => {
    const { leaderboard } = useData();
  return (
    <div>
      <h2>Leaderboard</h2>
        {leaderboard && leaderboard.length > 0 ? (
          <ul>
            {leaderboard.map((student, index) => (
              <li key={index}>
                {student.username} - {student.credits} credits
              </li>
            ))}
          </ul>
        ) : (
          <p>No leaderboard data available.</p>
        )}
    </div>
  )
}

export default Leaderboard
