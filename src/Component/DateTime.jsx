import React from 'react'

const DateTime = ({dateTime}) => {
  return (
    <>
    <section className="mt-20">
            <h1 className="text-[40px] font-bold text-white text-center p-4">
              To Do App
            </h1>
            <h2 className="date-time">{dateTime}</h2>
          </section>
    </>
  )
}

export default DateTime