import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TodoListItem from './TodoListItem';

export default function Todos() {
  // -------------------------
  //   خواندن از localStorage
  // -------------------------
  const getStoredTodos = () => {
    const stored = localStorage.getItem('todos');
    return stored ? JSON.parse(stored) : [
      { title: 'use state to', status: false, id: uuidv4() },
      { title: 'use effect test', status: false, id: uuidv4() },
      { title: 'done example', status: true, id: uuidv4() },
    ];
  };

  // -------------------------

  // -------------------------
  const [todos, setTodos] = useState(getStoredTodos);
  const [inputValue, setInputValue] = useState('');

  // -------------------------
 
  // -------------------------
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // -------------------------
  // حذف تسک
  // -------------------------
  const deletTodoHandler = (todo) => {
    const newTodo = todos.filter((todoItem) => todo.id !== todoItem.id);
    setTodos(newTodo);
  };

  // -------------------------
  // تیک زدن تسک (toggle)
  // -------------------------
  const tagleeTodo = (todo) => {
    const newTodos = todos.map((todoItem) =>
      todoItem.id === todo.id
        ? { ...todoItem, status: !todoItem.status }
        : todoItem
    );
    setTodos(newTodos);
  };

  // -------------------------
  // ویرایش تسک
  // -------------------------
  const editTodoTitle = (todo, newTitle) => {
    const newTodos = todos.map((todoItem) =>
      todoItem.id === todo.id ? { ...todoItem, title: newTitle } : todoItem
    );
    setTodos(newTodos);
  };

  // -------------------------
  // اضافه کردن تسک جدید
  // -------------------------
  const addTodoHandler = (e) => {
    if (e.key === 'Enter' && inputValue.trim() !== '') {
      const newTodo = { title: inputValue, status: false, id: uuidv4() };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  // -------------------------
  // رندر
  // -------------------------
  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center">
      <div className="w-full px-4 py-8 mx-auto shadow-lg lg:w-1/3 bg-white rounded-2xl">
        {/* عنوان */}
        <div className="flex items-center justify-center mb-6">
          <h1 className="text-4xl font-bold text-purple-600">TO DO APP</h1>
        </div>

        {/* input برای اضافه کردن تسک */}
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="What needs to be done today?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={addTodoHandler}
            className="w-full px-3 py-3 border rounded-lg outline-none border-gray-400 focus:border-purple-500 transition text-blue-600"
          />
        </div>

        {/* لیست تسک‌ها */}
        <ul className="divide-y divide-gray-200">
          {todos.map((todo) => (
            <TodoListItem
              key={todo.id}
              todo={todo}
              deletTodo={deletTodoHandler}
              tagleeTodo={tagleeTodo}
              editTodoTitle={editTodoTitle}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
