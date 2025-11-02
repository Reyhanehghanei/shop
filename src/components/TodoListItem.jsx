import { useState } from "react";
import DeleteIcon from "./icons/DeletIcon";
import EditIcon from "./icons/EditIcon";

export default function TodoListItem({ todo, deletTodo, tagleeTodo, editTodoTitle }) {
  const [todoEdit, setTodoEdit] = useState(false);
  const [editValue, setEditValue] = useState(todo?.title || "");

  const editTodoHandler = (event) => {
    if (event.key === "Enter" && editValue.trim() !== "") {
      editTodoTitle(todo, editValue);
      setTodoEdit(false);
      console.log("Edited todo:", editValue);
    }
  };

  return (
    <li className="relative flex items-center justify-between px-2 py-4 border-b border-gray-200">
      {todoEdit ? (
        <div className="w-full flex items-center">
          <input
            type="text"
            className="w-full px-3 py-3 border rounded-lg outline-none border-gray-400 focus:border-purple-500 transition text-blue-600"
            placeholder="edit"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={editTodoHandler}
          />
          <DeleteIcon
            className="ml-2 cursor-pointer"
            onClick={() => setTodoEdit(false)}
          />
        </div>
      ) : (
        <div className="flex items-center w-full justify-between">
          <div>
            <input
              type="checkbox"
              checked={todo?.status}
              onChange={() => tagleeTodo(todo)}
              className="accent-purple-500"
            />
            <p
              className={`inline-block ml-2 text-gray-700 ${
                todo?.status ? "line-through text-gray-400" : ""
              }`}
            >
              {todo?.title}
            </p>
          </div>
          <div className="flex items-center space-x-1">
            <EditIcon
              className="cursor-pointer text-blue-500"
              onClick={() => setTodoEdit(true)}
            />
            <DeleteIcon
              className="cursor-pointer text-red-500"
              onClick={() => deletTodo(todo)}
            />
          </div>
        </div>
      )}
    </li>
  );
}
