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

  return (
    <div className="min-h-screen flex-center-horizontal">
      <Todo todos={todos} setToDos={setToDos} />
      <Form todos={todos} setToDos={setToDos} />
    </div>
  );
};

export default App;
