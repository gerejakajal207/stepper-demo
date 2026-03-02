import "./App.css";
import { useState } from "react";

function App() {
  const messages = [
    "Learn React ⚛️",
    "Apply for jobs 💼",
    "Invest your new income 🤑",
  ];

  const messagesLength = messages.length;

  function handleClick(e) {
    if (e.target.innerText === "Next" && step !== messagesLength) {
      setStep((step) => step + 1);
    } else if (e.target.innerText === "Previous" && step !== 1) {
      setStep((step) => step - 1);
    }
  }

  function handleCross() {
    setFlag((value) => !value);
  }

  

  let [step, setStep] = useState(1);
  let [flag, setFlag] = useState(true);


  const stepsButtonData = ["Previous", "Next"];
  return (
    <div className="flex flex-col w-[50%] m-auto justify-center items-center ">
      <button
        onClick={handleCross}
        className={`self-end text-4xl ${flag?"hover:text-red-500":"hover:text-green-500"}`}>
        {flag ? <span>&times;</span>:<span>✓</span>}
      </button>
      {flag && (
        <div className="justify-center items-center flex flex-col gap-6 bg-gray-200 mt-4 p-2 rounded-xl">
          {/* Page numbers */}
          <div className="flex gap-6">
            {messages.map((message, messageIndex) => (
              <button
                key={message + messageIndex}
                // mein yaa mere se aagye bad gye ho (step) toh it is active
                className={`${step >= messageIndex + 1 ? "bg-blue-400" : ""} bg-blue-200 text-xl rounded-full  text-center w-12 h-12 `}>
                {messageIndex + 1}
              </button>
            ))}
          </div>
          {/* Message */}
          <div className="self-center">
            <p>{messages[step - 1]}</p>
          </div>
          {/* Previous and Next */}
          <div className="flex gap-10">
            {stepsButtonData.map((stepButton, stepButtonIndex) => (
              <button
                key={stepButton + stepButtonIndex}
                onClick={handleClick}
                className={`${(stepButton === "Previous" && step === 1) || (stepButton === "Next" && step === messagesLength) ? "bg-gray-600 cursor-not-allowed" : ""} bg-blue-200 font-bold text-base rounded-xl p-2`}>
                {stepButton}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
