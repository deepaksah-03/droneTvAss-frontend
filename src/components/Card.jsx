import React from 'react'

const Card = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-center text-gray-600 my-10">
        No properties found.
      </div>
    )
  }

  return (
    <div className='flex justify-center md:justify-start flex-wrap gap-5 mb-10'>
      {data.map((item) => (
        <div key={item._id} className='w-[250px] bg-gray-100 rounded p-4 shadow'>
          <div className="top flex flex-col mb-2">
            <h2 className='text-xl font-bold'>{item.name}</h2>
            <h3 className='text-lg font-semibold text-gray-700'>{item.location}</h3>
            <p className='font-medium text-gray-600'>{item.desc}</p>
          </div>
          <div className="bottom flex justify-between items-center">
            <div className="price font-bold text-[18px]">${item.price}</div>
            <div className="view bg-blue-600 px-3 py-1 rounded text-[#dadada] cursor-pointer hover:bg-blue-700">
              View
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Card
