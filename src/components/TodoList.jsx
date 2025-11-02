import TodoListItem from "./TodoListItem";

export default function TodoList({ todos , deletTodo , tagleeTodo , editTodoTitle}) {
  return (
    <ul className="list-reset">
      {todos.map((todo, index) => (
        <TodoListItem key={index} todo={todo} deletTodo={deletTodo} tagleeTodo={tagleeTodo} editTodoTitle={editTodoTitle} />
      ))}
    </ul> 
  );
}
