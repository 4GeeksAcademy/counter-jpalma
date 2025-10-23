import React from "react";
import Counter from "./Counter";

const Home = () => {
  const [count, setCount] = React.useState(0);
  const [isRunning, setIsRunning] = React.useState(false);

	 if (isRunning) {
    setInterval(() => setCount(count + 1), 1000);
  }


  return (
    <div className="text-center">
      <h2>Time</h2>
      <Counter time={count} />
      <div className="buttons">
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? "Stop" : "Start"}
        </button>
      </div>
    </div>
  );
};

export default Home;
