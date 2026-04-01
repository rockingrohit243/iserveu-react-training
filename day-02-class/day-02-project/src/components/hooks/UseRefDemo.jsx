import { useRef } from "react";

const UseRefDemo = () => {
  const inputRef = useRef();

  return (
    <div className="card">
      <h2>useRef</h2>
      <input ref={inputRef} placeholder="Click button..." />

      <button
        className="button"
        onClick={() => inputRef.current.focus()}
      >
        Focus Input
      </button>
    </div>
  );
};

export default UseRefDemo;