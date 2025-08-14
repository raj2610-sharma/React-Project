import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { MdCheck, MdDelete } from "react-icons/md";
import DateTime from "./DateTime";
import Form from "./Form";
import List from "./List";

const ToDo = () => {
    const localKey = "React ToDo"
  const [inputValue, setInputValue] = useState("");
  const [task, setTask] = useState(()=>{
   const rawTodos = localStorage.getItem(localKey);
   if(!rawTodos) return [];
   return JSON.parse(rawTodos)
  });
  const [dateTime, setDateTime] = useState("");
  const [editTask, setEditTask] = useState(null);

  const handleOnchange = (value) => {
    setInputValue(value);
  };

  const handleFormsubmit = (event) => {
    event.preventDefault();

    if (!inputValue) {
      alert("Please Add The Value");
      return;
    }

    if (editTask !== null) {
      setTask((prev) =>
        prev.map((curElem, index) =>
          index === editTask ? inputValue : curElem
        )
      );
      setInputValue("");
      setEditTask(null);
      return;
    }

    if (task.includes(inputValue)) {
      alert("Value Is Already Used Please Add Another");
      setInputValue("");
      return;
    }

    setTask((prevTask) => [...prevTask, inputValue]);
    setInputValue("");
  };

// LocalStorage
localStorage.setItem(localKey,JSON.stringify(task))

  useEffect(() => {
    const interval = setInterval(() => {
      const NewDate = new Date();
      const formatDate = NewDate.toLocaleDateString();
      const formatTime = NewDate.toLocaleTimeString();
      setDateTime(`${formatDate} - ${formatTime}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleDelete = (value) => {
    const upDateTask = task.filter((curElem) => curElem !== value);
    setTask(upDateTask);
  };

  const handleDeleteAllTodo = () => {
    setTask([]);
  };

  const handleOnEdit = (index) => {
    setInputValue(task[index]);
    setEditTask(index);
  };

  return (
    <>
      <div className="bg-black h-screen">
        <div className="container mx-auto pt-5 w-100 h-100 ">
          <DateTime dateTime={dateTime} />
          <Form
            onsubmit={handleFormsubmit}
            onchange={handleOnchange}
            inputValue={inputValue}
          />

          <section className="myUnOrdList">
            <ul>
              {task.map((curElem, index) => {
                return (
                  <List
                    id={index}
                    data={curElem}
                    onedit={handleOnEdit}
                    ondelete={handleDelete}
                  />
                );
              })}
            </ul>
          </section>

          <section className="flex justify-center">
            <button className="clear-btn" onClick={handleDeleteAllTodo}>
              Clear All
            </button>
          </section>
        </div>
      </div>
    </>
  );
};

export default ToDo;
