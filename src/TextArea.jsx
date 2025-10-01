import React, { useState } from "react";

const TextArea = () => {
  const [text, setText] = useState("");
  const handleChange = (e) => {
    setText(e.target.value);
  };
  const upperCase = () => {
    setText(text.toUpperCase());
  };
  const lowerCase = () => {
    setText(text.toLowerCase());
  };
  const clerText = () => {
    setText("");
  };
  const removeSpace = () => {
    setText(text.replaceAll("  ", ""));
  };

  const Charlength=()=>{
            setText(text.trim().length)

  }
  return (
    <div className="w-full min-h-fit mx-auto ">
      <div className="text-center">
        <h1 className="font-semibold tracking-wider text-6xl mt-10 bg-gradient-to-r from-purple-700 to bg-cyan-400 bg-clip-text text-transparent p-5">
          My TextUtils App
        </h1>
        <textarea
          onChange={handleChange}
          type="text"
          name="messege"
          rows={6}
          value={text}
          placeholder=" Please type your msg here"
          required
          className="border border-white/10  bg-gray-900/40 rounded-sm w-[650px] p-2 focus:outline-none transition focus:border-purple-500 mt-6 "
        />
      </div>
      <div
        className="max-w-2xl flex flex-row justify-between mx-auto text-center
      mt-5"
      >
        <button
          onClick={upperCase}
          className="bg-violet-700 p-3 rounded-sm px-4 text-md hover:-translate-y-0.5 transition-all"
        >
          Uppercase
        </button>
        <button
          onClick={lowerCase}
          className="bg-violet-700 p-3 rounded-sm px-4 text-md hover:-translate-y-0.5 transition-all"
        >
          Lowercase
        </button>
        <button
        onClick={Charlength}
        className="bg-violet-700 p-3 rounded-sm px-4 text-md hover:-translate-y-0.5 transition-all">
          Charlength
        </button>
        <button
          onClick={clerText}
          className="bg-violet-700 p-3 rounded-sm px-4 text-md hover:-translate-y-0.5 transition-all"
        >
          ClearText
        </button>
        <button
          onClick={removeSpace}
          className="bg-violet-700 p-3 rounded-sm px-4 text-md hover:-translate-y-0.5 transition-all"
        >
          SpaceRemove
        </button>
      </div>
    </div>
  );
};

export default TextArea;
