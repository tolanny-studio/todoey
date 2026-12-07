import { type Dispatch, type SetStateAction } from "react";
import { IoAddCircle } from "react-icons/io5";
import { type ToDo } from "../types/todo";

type FormProps = {
  todos: ToDo[];
  setToDos: Dispatch<SetStateAction<ToDo[]>>;
  showInput: boolean;
  setShowInput: Dispatch<SetStateAction<boolean>>;
  task: string;
  setTask: Dispatch<SetStateAction<string>>;
  editID: number | null;
  setEditID: Dispatch<SetStateAction<number | null>>;
};

const Form = ({
  todos,
  editID,
  task,
  setTask,
  setToDos,
  showInput,
  setShowInput,
  setEditID,
}: FormProps) => {
  const handleAddToDo = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (editID) {
      console.log(editID);
      setToDos((prevTodos) =>
        prevTodos.map((todo) =>
          todo.id === editID ? { ...todo, todo: task.trim() } : todo,
        ),
      );

      setEditID(null);
    } else {
      if (!showInput) {
        setShowInput(true);
        return;
      }

      const trimmedTask = task.trim();

      if (!trimmedTask) return;

      setToDos((prev) => {
        const newId = Math.max(0, ...prev.map((todo) => todo.id)) + 1;

        const newInput: ToDo = {
          id: newId,
          todo: trimmedTask,
          completed: false,
        };

        return [...prev, newInput];
      });
    }
    setTask("");
    setShowInput(false);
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

      <button
        type="button"
        onClick={handleAddToDo}
        className="text-primary-purple text-4xl"
      >
        <IoAddCircle />
      </button>
    </form>
  );
};

export default Form;
