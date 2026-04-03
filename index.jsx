import { useState } from "react";
import { createRoot } from "react-dom/client";

function Score() {
 
  const [score, setScore] = useState(0);
  const [ball, setBall] = useState(0);
  const [wicket, setWicket] = useState(0);

  function handleClick1() {
    setScore(score + 1);
    setBall(ball + 1);
  }

  function handleClick2() {
    setScore(score + 2);
    setBall(ball + 1);
  }

  function handleClick3() {
    setScore(score + 3);
    setBall(ball + 1);
  }

  function handleClick4() {
    setScore(score + 4);
    setBall(ball + 1);
  }

  function handleClick5() {
    setScore(score + 5); 
    setBall(ball + 1);
  }

  function handleClick6() {
    setScore(score + 6);
    setBall(ball + 1);
  }

  function handleClick02() {
    setScore(score + 1); 
  }

  function handleClick03() {
    setBall(ball + 1);
    setWicket(wicket + 1);
  }

  function handleClick01() {
    setScore(score + 1); 
  }

  return (
    <div>
      <h1>CRICKET SCORE BOARD</h1>

     
      <h2 >Score: {score}</h2>
      <h2>Balls: {ball}</h2>
      <h2>Wickets: {wicket}</h2>

      <button onClick={handleClick01}>No Ball</button>
      <button onClick={handleClick02}>Wide Ball</button>
      <button onClick={handleClick03}>Wicket</button>

      <br /><br />
    <button onClick={handleClick1}>1</button>
      <button  onClick={handleClick2}>2</button>
      <button  onClick={handleClick3}>3</button>
      <button   onClick={handleClick4}>4</button>
      <button   onClick={handleClick6}>6</button>
      <button   onClick={handleClick5}>5</button>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Score />);