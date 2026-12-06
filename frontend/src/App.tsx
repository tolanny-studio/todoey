import { useState } from "react";
import Form from "./components/Form/Form";
import Todo from "./components/Todo/Todo";
import { type ToDo } from "./components/types/todo";

const App = () => {
  const toDos = [
    {
      id: 1,
      todo: "Walk the ram",
    },
  ];

  const [todos, setToDos] = useState<ToDo[]>(toDos);

  return (
    <div className="min-h-screen flex-center-horizontal">
      <Todo todos={todos}  />
      <Form todos={todos} setToDos={setToDos}/>
    </div>
  );
};

export default App;
