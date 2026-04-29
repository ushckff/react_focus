import { useRef } from "react";

const Task01_FocusInput = () => {
  const inputRef = useRef(null);
  function handleClick() {
    inputRef.current.focus();
  }
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 400 }}>
      <input placeholder="Поле ввода" ref={inputRef} />
      <button onClick={handleClick}>Сфокусироваться на поле</button>
    </div>
  );
};

export default Task01_FocusInput;
