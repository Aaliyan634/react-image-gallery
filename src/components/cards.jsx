import React from 'react'

const cards = (props) => {
  return (
    <div>
         <a href={props.elem.url} target='_blank'>
            <div className='h-40 w-40 sm:h-48 sm:w-44 md:h-50 md:w-45 bg-white rounded-xl'>
              <img
                className='h-full w-full object-cover rounded'
                src={props.elem.download_url}
                alt=''
              />
            </div>
            <h1 className='mt-2 ml-2 font-semibold text-sm sm:text-base'>
              {props.elem.author}
            </h1>
          </a>
      
    </div>
  )
}

export default cards
