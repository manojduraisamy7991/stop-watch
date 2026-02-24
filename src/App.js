import { useState, useEffect, useRef } from "react";

export default function App() {
  const [seconds, setSeconds] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [start, setStart] = useState(false);
  let timer = useRef(null);

  useEffect(() => {
    if (start) {
      timer = setInterval(() => {
        setSeconds((preSeconds) => preSeconds + 1);
      }, 200);
      return () => clearInterval(timer);
    }
  }, [start]);

  const handleReset = () => {
    clearInterval(null);
    setSeconds(0);
    setStart(false);
  };

  const handleMinutes = (sec) => {
    if (sec == 60) {
      setSeconds(0);
      setStart(true);
      setMinutes((preMin) => preMin + 1);
    }
  };
  console.log(seconds, minutes, "sec");

  return (
    <div className="App">
      <h1>Stop Watch</h1>
      <h2>seconds = {seconds}</h2>
      <h2>minutes = {minutes}</h2>
      <h3>{handleMinutes(seconds)}</h3>
      <button onClick={() => setStart((preState) => !preState)}>Start</button>
      <button onClick={() => setStart((preState) => !preState)}>Stop</button>
      <button onClick={() => handleReset()}>Reset</button>
    </div>
  );
}
