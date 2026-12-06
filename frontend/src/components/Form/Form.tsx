import React, { useState, type MouseEvent } from "react";
import { IoAddCircle } from "react-icons/io5";
import { type ToDo } from "../types/todo";

type FormProps = {
  todos: ToDo[];
  setToDos: React.Dispatch<React.SetStateAction<ToDo[]>>;
};

const Form = ({ todos, setToDos }: FormProps) => {
  const [showInput, setShowInput] = useState(false);
  const [task, setTask] = useState<string>("");
  const handleAddToDo = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setShowInput(!showInput);
    if (showInput) {
      const newInput = {
        id: todos.length + 1,
        todo: task.trim(),
      };
      setToDos([...todos, newInput]);
      setTask("")
    }
  };

  return (
    <form className="flex-center-horizontal fixed bottom-4 left-1/2 -translate-x-1/2 flex space-x-4 w-full">
      {showInput && (
        <input
          className="placeholder:text-gray-500 placeholder:italic border-2 w-[60%] border-primary-purple p-2 rounded"
          placeholder="Enter Task ..."
          type="text"
          name="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
      )}

      <button onClick={handleAddToDo} className="text-primary-purple text-4xl">
        <IoAddCircle />
      </button>
    </form>
  );
};

export default Form;
