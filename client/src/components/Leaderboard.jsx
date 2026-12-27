import React from 'react'
import {useData} from '../context/Data.context'

const Leaderboard = () => {
    const { leaderboard } = useData();
    console.log('Leaderboard data:', leaderboard);
  return (
    <div>
      <h2>Leaderboard</h2>
      
    </div>
  )
}

export default Leaderboard
