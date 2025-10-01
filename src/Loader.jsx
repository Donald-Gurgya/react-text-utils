import React from 'react'

const Loader = () => {
  return (
<div>
      <div className="h-40 grid place-items-center">
        <div
          className="h-10 w-10 animate-spin rounded-full border-4 border-white border-t-transparent"
          aria-label="Loading"
          role="status"
        ></div>
      </div>
    </div>
  )
}

export default Loader
