import { useState } from "react";
import Form from "./components/Form/Form";
import Todo from "./components/Todo/Todo";
import { type ToDo } from "./components/types/todo";

const App = () => {
  const [todos, setToDos] = useState<ToDo[]>([
    {
      id: 1,
      todo: "Walk the ram",
      completed: false,
    },
  ]);
  const [showInput, setShowInput] = useState(false);
  const [task, setTask] = useState<string>("");
  const [editID, setEditID] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex-center-horizontal">
      <Todo
        todos={todos}
        setToDos={setToDos}
        showInput={showInput}
        setShowInput={setShowInput}
        task={task}
        setTask={setTask}
        setEditID={setEditID}
      />
      <Form
        todos={todos}
        setToDos={setToDos}
        showInput={showInput}
        setShowInput={setShowInput}
        task={task}
        setTask={setTask}
        editID={editID}
        setEditID={setEditID}
      />
    </div>
  );
};

export default App;
