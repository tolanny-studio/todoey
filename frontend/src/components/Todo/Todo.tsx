import { type Dispatch, type SetStateAction } from "react";

import { FaPencil } from "react-icons/fa6";
import { MdDeleteForever } from "react-icons/md";
import { type ToDo } from "../types/todo";

type ToDoProps = {
  todos: ToDo[];
  setToDos: Dispatch<SetStateAction<ToDo[]>>;
  showInput: boolean;
  setShowInput: Dispatch<SetStateAction<boolean>>;
  task: string;
  setTask: Dispatch<SetStateAction<string>>;
  setEditID: Dispatch<SetStateAction<number | null>>;
};

const Todo = ({
  task,
  setTask,
  todos,
  setToDos,
  showInput,
  setShowInput,
  setEditID,
}: ToDoProps) => {
  const handleCompleted = (id: number) => {
    setToDos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const handleDelete = (id: number) => {
    const uncompletedTask = todos.filter((todo) => todo.id !== id);
    if (!uncompletedTask) return;
    setToDos(uncompletedTask);
  };

  const updateTask = (id: number) => {
    if (!showInput) setShowInput(true);

    const taskToUpdate = todos.find((task) => task.id === id);
    if (!taskToUpdate) return;
    setTask(taskToUpdate.todo);
    setEditID(id);
  };

  return (
    <div className="w-[80%]">
      {todos.map((todo) => (
        <div key={todo.id} className="flex-col space-y-4 mt-5 p-4">
          <div className="flex-center-vertical justify-between">
            <div className="flex-center-horizontal">
              <input
                type="checkbox"
                className="accent-primary-purple w-6"
                checked={todo.completed}
                onChange={() => handleCompleted(todo.id)}
              />

              <span
                className={`text-2xl pl-2 ${
                  todo.completed ? "line-through" : ""
                }`}
              >
                {todo.todo}
              </span>
            </div>

            <div className="flex-center-vertical space-x-4">
              <button type="button" onClick={() => updateTask(todo.id)}>
                <FaPencil className="text-2xl text-slate-400" />
              </button>

              <button type="button" onClick={() => handleDelete(todo.id)}>
                <MdDeleteForever className="text-2xl text-rose-700" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Todo;
