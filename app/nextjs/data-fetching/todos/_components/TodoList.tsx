"use client";
import Link from "next/link";
import useSWR, { mutate } from "swr"; //mutate global

const getTodos = async () => {
  const response = await fetch("http://localhost:3001/todos");

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }
  return response.json();
};

const TodoList = () => {
  const {
    data: todos,
    isLoading,
    error,
    // mutate,
  } = useSWR("/todos", getTodos, {
    fallbackData: [],
  });

  const handleReload = () => {
    // mutate(
    //   (data: { id: number; title: string; body: string }[]) => {
    //     console.log(data);
    //     return data;
    //   },
    //   {
    //     revalidate: false,
    //   },
    // );
    mutate("/todos");
  };
  if (isLoading) {
    return <h2>Loading...</h2>;
  }
  if (error) {
    return <h2>{error.message}</h2>;
  }
  return (
    <div className="w-full flex flex-col gap-5">
      <span>Todo List Clone</span>
      <button onClick={handleReload}>Reload</button>
      {todos.map((todo: { id: number; title: string; body: string }) => (
        <div className="" key={todo.id}>
          <h2>
            <Link href={`/nextjs/data-fetching/todos/${todo.id}`}>
              {todo.title}
            </Link>
          </h2>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
