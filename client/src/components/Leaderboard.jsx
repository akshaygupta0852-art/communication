import {useData} from '../context/Data.context'

const Leaderboard = () => {
    const { leaderboard } = useData();
  return (
    <div className="p-4 max-w-xl mt-8 mx-auto bg-paper rounded-lg shadow-md">
      <h2 className='text-lg font-semibold text-ink'>Leaderboard</h2>
        {leaderboard && leaderboard.length > 0 ? (
          <ul className="list-none p-0 space-x-0 space-y-2 mt-4">
            {leaderboard.map((student, index) => (
              <li key={index} className={`border w-full flex justify-between ${index === 0 ? 'bg-rank-1 border-rank-1-border' : index === 1 ? 'bg-rank-2 border-rank-2-border' : index === 2 ? 'bg-rank-3 border-rank-3-border' : 'bg-white border-line'} px-4 rounded-lg py-2`}>
                <span className="font-medium tracking-widest font-display">{index + 1}<sup>{index == 0 ? 'st' : index == 1 ? "nd" : index == 2 ? 'rd' : 
                'th' }</sup> {student.username}</span> <span className="font-bold text-sm text-ink-muted">{student.credits} credits</span>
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
