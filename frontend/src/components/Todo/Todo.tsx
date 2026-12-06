import React from "react";
import { type ToDo } from "../types/todo";

type ToDoProps = {
  todos: ToDo[];
};

const Todo = ({ todos }: ToDoProps) => {
  return (
    <div>
      {todos.map((todo) => (
        <div key={todo.id}>{todo.todo}</div>
      ))}
    </div>
  );
};

export default Todo;
