// React import karte hai taki React Components aur Hooks use kar sakein
import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";

// Icons import kar rahe hain react-icons se (Tick aur Delete ke liye)
import { MdCheck, MdDelete } from "react-icons/md";

const SingleToDoApp = () => {
  /*
    1) inputValue -> Input box ka current text store karega
    2) task -> Saari tasks ko array ke form me store karega
    3) dateTime -> Current date & time store karega (clock ke liye)
  */
  const [inputValue, setInputValue] = useState("");
  const [task, setTask] = useState([]);
  const [dateTime, setDateTime] = useState("");
  const [editTask, setEditTask] = useState(null);

  // Input box me type karte waqt state update karne ka function
  const handleOnchange = (value) => {
    setInputValue(value); // jo user type karega wo inputValue me set hoga
  };

  // Form submit hone par nayi task add karne ka function
  const handleFormsubmit = (event) => {
    event.preventDefault(); // Default page reload hone se rokta hai

    if (!inputValue) {
      alert("Please Add The Value");
      return;
    } // Agar input khali hai to kuch mat karo

    // Edit Operation
    if (editTask !== null) {
      setTask((prev) =>
        prev.map((curElem, index) =>
          index === editTask ? inputValue : curElem
        )
      );
      setInputValue("");
      setEditTask(null); // reset edit mode
      return;
    }

    // Agar task pehle se exist karti hai to nayi add mat karo
    if (task.includes(inputValue)) {
      alert("Value Is Already Used Please Add Another");
      setInputValue(""); // Input clear kar do
      return;
    }

    // Nayi task add karte hain (Spread operator se purani tasks + new task)
    setTask((prevTask) => [...prevTask, inputValue]);

    // Input box reset kar do
    setInputValue("");
  };

  /*
    useEffect -> React hook jo component render hone k baad run hota hai
    Yaha 1 second k interval par real-time date & time dikhane k liye use hua
  */
  useEffect(() => {
    const interval = setInterval(() => {
      const NewDate = new Date(); // Current date-time object
      const formatDate = NewDate.toLocaleDateString(); // Date ko readable format me
      const formatTime = NewDate.toLocaleTimeString(); // Time ko readable format me
      setDateTime(`${formatDate} - ${formatTime}`); // Dono ko ek string me set kar diya
    }, 1000);

    // Cleanup -> Component band hone par interval band kar dega
    return () => clearInterval(interval);
  }, []); // Empty dependency -> Sirf 1st render par run hoga

  // Single task delete karne ka function
  const handleDelete = (value) => {
    /*
      filter() ek naya array return karta hai jisme sirf wahi elements aayenge
      jo condition true karenge.

      Yaha condition => curElem !== value
        - Har element check hoga
        - Jo clicked task ke equal hoga wo naya array me nahi aayega
        - Baaki sab reh jayenge
    */
    const upDateTask = task.filter((curElem) => curElem !== value);

    // Updated task list ko state me set kar diya
    setTask(upDateTask);
  };

  // Saari tasks delete karne ka function
  const handleDeleteAllTodo = () => {
    // Empty array set karke saari tasks hata di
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
          {/* Heading and Real Time Date-Time */}
          <section className="mt-20">
            <h1 className="text-[40px] font-bold text-white text-center p-4">
              To Do App
            </h1>
            <h2 className="date-time">{dateTime}</h2>
          </section>

          {/* Input Form Section */}
          <section className="ToDo_app">
            <form action="" onSubmit={handleFormsubmit}>
              <div>
                <input
                  type="text"
                  autoComplete="off" // Input suggestions band karega
                  value={inputValue} // Input box ka value state se bind hai
                  onChange={(event) => handleOnchange(event.target.value)} // Type karte hi state update
                />
              </div>
              <div>
                <button type="submit">Add Task</button>
              </div>
            </form>
          </section>

          {/* Task List Section */}
          <section className="myUnOrdList">
            <ul>
              {/*
                map() -> Array ke har element ko ek naya React element me convert karta hai.
                Yaha har task ke liye ek <li> ban raha hai.

                - curElem => Current task ka naam
                - index => Current element ka position (unique key ke liye use)
              */}
              {task.map((curElem, index) => {
                return (
                  <li key={index} className="todo-item">
                    {/* Task ka text show ho raha hai */}
                    <span>{curElem}</span>

                    <div>
                      {/* Complete/Check Button (abhi sirf UI ke liye) */}
                      <button
                        className="check-btn"
                        onClick={() => handleOnEdit(index)}
                      >
                        <FaRegEdit />
                      </button>

                      {/* Delete Button (Single Task delete k liye) */}
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(curElem)}
                      >
                        <MdDelete />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Clear All Button */}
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

export default SingleToDoApp;
