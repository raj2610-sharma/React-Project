import React from 'react'

const Form = ({onsubmit,onchange,inputValue}) => {
  return (
    <>
     <section className="ToDo_app">
                <form action="" onSubmit={onsubmit}>
                  <div>
                    <input
                      type="text"
                      autoComplete="off"
                      value={inputValue}
                      onChange={(event) => onchange(event.target.value)}
                    />
                  </div>
                  <div>
                    <button type="submit">Add Task</button>
                  </div>
                </form>
              </section>
    </>
  )
}

export default Form