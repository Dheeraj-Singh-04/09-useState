import React from "react";
import { useState } from "react";

const ObjUse = () => {
  const [obj, setObj] = useState({
    name: "Dheeraj",
    age: 20,
  });
  const btnClick = () => {
    // const obj2 = { ...obj };
    // obj2.name = "Shiv";
    // setObj(obj2);

    // second way
    setObj({ ...obj, name: "Shiv by second way" });
    console.log("Btn clicked");
  };
  return (
    <div>
      <h3>
        {obj.name},{obj.age}
      </h3>
      <button onClick={btnClick}>Chang username</button>
    </div>
  );
};

export default ObjUse;
