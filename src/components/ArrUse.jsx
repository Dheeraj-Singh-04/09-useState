import React, { useState } from "react";

const ArrUse = () => {
  const [arr, setArr] = useState(["dheeraj", "shiv", "sawan", "Jasnoor"]);
  const updateList = () => {
    // const newArr = [...arr];
    // newArr.push("Jashan");
    // setArr(newArr);

    // second way
    setArr((prev) => [...arr, "Jashan"]);
  };
  return (
    <div>
      <ul>
        {arr.map((elem, idx) => (
          <li key={idx}>{elem}</li>
        ))}
      </ul>
      <button onClick={updateList}>Add name</button>
    </div>
  );
};

export default ArrUse;
