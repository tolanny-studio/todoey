import React, { useState, type MouseEvent } from "react";
import { IoAddCircle } from "react-icons/io5";
import { type ToDo } from "../types/todo";

type FormProps = {
  todos: ToDo[];
};

const Form = ({ todos }: FormProps) => {
  const handleAddToDo = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    console.log(todos);
  };

  return (
    <form className="flex-center-horizontal fixed bottom-4 left-1/2 -translate-x-1/2 flex space-x-4 w-full">
      <input
        className="placeholder:text-gray-500 placeholder:italic border-2 w-[60%] border-primary-purple p-2 rounded"
        placeholder="Enter Task ..."
        type="text"
        name="text"
      />

      <button onClick={handleAddToDo} className="text-primary-purple text-4xl">
        <IoAddCircle />
      </button>
    </form>
  );
};

export default Form;
