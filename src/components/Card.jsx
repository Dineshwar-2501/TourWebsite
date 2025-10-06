import React from 'react'
import data from './data'

const Card = () => {
  return (
    <div className="flex flex-wrap gap-4 justify-center my-10">
      {data.map((place, index) => (
        <div
          key={index}
          className="w-full max-w-xs overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg shadow-slate-950/5"
        >
          <img
            className="m-1.5 h-max w-[calc(100%-12px)] rounded-[5px]"
            src={place.img}
            alt={place.name}
          />
          <div className="h-max w-full rounded px-3 py-2">
            <h6 className="font-sans text-base font-bold text-current antialiased md:text-lg lg:text-xl">
              {place.name}
            </h6>``
            <p className="my-1 font-sans text-base text-slate-600 antialiased">
              {place.description}
            </p>
            <p className="font-sans text-sm text-slate-500 italic">
              Price: {place.price}
            </p>
          </div>
          <div className="w-full rounded px-3 pb-3 pt-1.5">
            <button className="inline-flex rounded-md border border-slate-800 bg-slate-800 px-4 py-2 text-center font-sans text-sm font-medium text-slate-50 transition-all duration-300 ease-in hover:border-slate-700 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none">
              Read More
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Card
