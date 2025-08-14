import React from 'react'
import { FaRegEdit } from 'react-icons/fa'
import { MdDelete } from 'react-icons/md'

const List = ({id, data, onedit, ondelete}) => {
  return (
   <>
    <li key={id} className="todo-item">
                    <span>{data}</span>
                    <div>
                      <button
                        className="check-btn"
                        onClick={() => onedit(id)}
                      >
                        <FaRegEdit />
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => ondelete(data)}
                      >
                        <MdDelete />
                      </button>
                    </div>
                  </li>
   </>
  )
}

export default List