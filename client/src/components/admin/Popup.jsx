import React from 'react'

const Popup = ({ message, setMessage }) => {
  return (
    <div className="fixed inset-0 min-h-dynamic z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-md rounded-2xl border border-line bg-surface p-6 font-sans text-ink shadow-xl">
        <div>
          <button className="absolute top-4 right-4 text-ink cursor-pointer hover:text-ink/60" >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="mt-4 text-center">
          <h3 className="text-lg font-medium">{message}</h3>
          <div className="mt-4">
            <button onClick={() => setMessage(null)} className="px-4 py-2 text-sm font-medium text-white bg-oxford hover:bg-oxford-hover rounded-md">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Popup