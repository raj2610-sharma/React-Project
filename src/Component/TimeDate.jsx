import React, { useEffect, useState } from 'react'

const TimeDate = () => {
    const [dateTime, setDateTime] = useState("");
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

  return (
   <>
    <h2 className="date-time">{dateTime}</h2>
   </>
  )
}

export default TimeDate