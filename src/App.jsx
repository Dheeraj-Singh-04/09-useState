import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import ObjUse from "./components/ObjUse";
import ArrUse from "./components/ArrUse";

function App() {
  // let num = 10;
  // const changeNum = () => {
  //  num= num + 20;
  //   console.log(num);
  // };
  // if you try to change the value of num like this, the value will be changed but not visible on the website, technically it is changed, you can confirm by print it over the console

  // so, to print the value over the website, use the useState()

  // const [num, setNum] = useState(10);

  // setNum is used to change the value
  // const changeNum = () => {
  //   setNum(20);
  // };

  // useState with String
  const [name, setName] = useState("Dheeraj");

  // useState with Boolean
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const confirmLogin = () => {
    setIsLoggedIn(true);
  };
  const confirmLogout = () => {
    setIsLoggedIn(false);
  };

  //useState with array
  const [arr, setArr] = useState([1]);

  // increase and decreases logic
  const [num, setNum] = useState(10);

  const increaseNum = () => {
    setNum(num + 1);
  };
  const decreaseNum = () => {
    setNum(num - 1);
  };

  return (
    <>
      {/* <h1>Value of num is {num}</h1>
      <button onClick={changeNum}>Change the value</button> */}
      {/* useState with String */}
      {/* <h2>user Name= {name}</h2>
      <button onClick={() => setName("React Learner")}>Change Name</button> */}

      {/* useState with Boolean */}
      {/* {isLoggedIn ? <h4>Welcome,user is Login </h4> : <h4>Please Login</h4>}
      <div className="btn">
        <button onClick={confirmLogin}>Login</button>
        <button onClick={confirmLogout}>Logout</button>
      </div> */}

      {/* increase & decrease logic */}
      {/* <h1>{num}</h1>
      <div className="btn">
        <button onClick={increaseNum}>Increase</button>
        <button onClick={decreaseNum}>Decrease</button>
      </div> */}
      <ObjUse />
      <ArrUse />
    </>
  );
}

export default App;
