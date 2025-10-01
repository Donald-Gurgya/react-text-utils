import React from 'react'

const Alert = ({alert,setAlert}) => {
    const handleDismiss=()=>{
      setAlert(false)
    }
  return (
    <>
  {alert &&
   <div className='top-0 mx-auto max-w-3xl mt-5  z-40 bg-white/10 backdrop-blur-lg shadow-lg h-40  rounded-md text-gray-400 p-4  transition-all duration-300 ease-out relative'>
   
      <h1 className='text-center text-3xl p-2 bg-gradient-to-b from-cyan-400 to-purple-600 bg-clip-text text-transparent'>This is Alert</h1>
       <button onClick={handleDismiss} className='fixed top-1 right-1 p-2 px-4 border border-b-gray-300 rounded-md cursor-pointer hover:-translate-y-0.5 '>X</button>
      <h3>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim a ut, in dolore nisi quis velit at quasi nesciunt ducimus quia architecto magnam quibusdam quas consectetur illum voluptas quidem quam?</h3>
  </div>}
    </>
  )
}

export default Alert
