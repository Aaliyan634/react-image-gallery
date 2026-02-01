import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from "./components/cards"

const App = () => {
  const [state, setState] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async function () {
    const responce = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`)
    setState(responce.data)
  }

  useEffect(
    function () {
      getData()
    }
  ), [index]

  let printUserData = (
    <h3 className='text-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-sm sm:text-base'>
      Loading...
    </h3>
  )

  if (state.length > 0) {
    printUserData = state.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card elem={elem}/>

        </div>
      )
    })
  }

  return (
    <div className='h-screen overflow-auto bg-black text-white'>
      <div className='flex items-center flex-col m-4 sm:m-6 md:m-8'>
        <div>
          <h1 className='flex flex-wrap gap-3 sm:gap-4 md:gap-5 justify-center'>
            {printUserData}
          </h1>
        </div>

        <div className='flex gap-4 sm:gap-10 md:gap-20 mt-8 flex-row flex-wrap justify-center'>
          <button
            onClick={() => {
              if (index > 1) {
                setIndex(index - 1)
                setState([])
              }
            }}
            className='text-black bg-amber-400 font-semibold text-lg sm:text-xl md:text-2xl py-2 sm:py-3 px-10 sm:px-16 md:px-20 rounded hover:scale-95 hover:font-bold'
          >
            Prev
          </button>

          <button
            onClick={() => {
              setIndex(index + 1)
              setState([])
            }}
            className='text-black bg-amber-400 font-semibold text-lg sm:text-xl md:text-2xl py-2 sm:py-3 px-10 sm:px-16 md:px-20 rounded hover:scale-95 hover:font-bold'
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
