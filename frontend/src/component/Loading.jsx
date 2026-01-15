import React from 'react'
import { RotatingLines } from 'react-loader-spinner'

const Loading = () => {
  return (
    <div className="h-screen w-screen flex items-center justify-center">
        <RotatingLines
          visible={true}
          height="96"
          width="96"
          color="blue"
          strokeWidth="5"
          animationDuration="0.75"
        />
      </div>
  )
}

export default Loading