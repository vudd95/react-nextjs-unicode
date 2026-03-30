"use client";
import { notFound } from "next/navigation";
import useSWR from "swr";

interface TodoProps {
  id: string;
}

interface CustomError extends Error {
  status?: number;
  message: string;
}

const getPost = async (id: string) => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
  );
  if (response.status === 404) {
    const error: CustomError = new Error("Post not found");
    error.status = response.status;
    throw error;
  }
  if (!response.ok) {
    throw new Error("Failed to fetch todo details");
  }
  return response.json();
};

const Todo = ({ id }: TodoProps) => {
  const {
    data: todo,
    isLoading,
    error,
  } = useSWR(`/posts/${id}`, () => getPost(id));
  console.log(todo);
  if (isLoading) {
    return <h2>Loading...</h2>;
  }
  if (error?.status === 404) {
    return notFound();
  }
  if (error) {
    return <h2>{error.message}</h2>;
  }
  return <div>{todo.body}</div>;
};

export default Todo;
