import Link from "next/link";
import TodoList from "./_components/TodoList";
import TodoAdd from "./_components/TodoAdd";

const TodosPage = () => {
  return (
    <div>
      <TodoList />
      <TodoAdd />
    </div>
  );
};

export default TodosPage;
