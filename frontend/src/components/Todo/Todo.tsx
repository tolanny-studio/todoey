import React from "react";

import { FaPencil } from "react-icons/fa6";
import { MdDeleteForever } from "react-icons/md";
import { type ToDo } from "../types/todo";

type ToDoProps = {
  todos: ToDo[];
};

const Todo = ({ todos }: ToDoProps) => {
  return (
    <div className="w-[80%]">
      {todos.map((todo) => (
        <div key={todo.id} className="flex-col space-y-4 mt-5 p-4">
          <div className="flex-center-vertical justify-between">
            <div className="flex-center-horizontal">
              <input
                type="checkbox"
                name=""
                id=""
                className="accent-primary-purple  w-6"
              />
              <span className="text-2xl pl-2">{todo.todo}</span>
            </div>

            <div className="flex-center-vertical space-x-4">
              <button className="">
                <FaPencil className="text-2xl text-slate-400"/>
              </button>
              <button>
                <MdDeleteForever className="text-2xl text-rose-700"/>
              </button>
            </div>
          </div>

          {/* <div className="w-[80%] h-[.1rem] bg-slate-400"></div> */}
        </div>
      ))}
    </div>
  );
};

export default Todo;
